import { randomUUID } from 'node:crypto'
import { bareWord, STAR_XP, starsFor, tokenize, wordsOf } from '../../shared/rules/dictations.js'
import { levelFromXp } from '../../shared/rules/levels.js'
import type { RewardTable } from '../../shared/rules/settings.js'
import type {
  AdminDictationDetail,
  AdminDictationsResponse,
  CorrectionResponse,
  DictationResult,
  DictationSheet,
  DictationStudentResult,
  DictationSummary,
  StudentDictationDetail,
  StudentDictationsResponse,
  StudentDictationSummary,
} from '../../shared/schemas/dictations.js'
import type { SqlReader, SqlRow, SqlWriter } from '../db/sqlite.js'
import { ApiError, notFound } from '../http.js'
import { awardBadges, totalsOf } from '../progress/service.js'
import { readGameSettings } from '../settings/service.js'
import type { Dictation } from './authoring.js'
import { DICTATIONS, findDictation } from './index.js'
import { rewardDetail, starsDetail } from './labels.js'

/** Dictées : ce que l'élève en fait, et ce que l'admin en voit. */

const HARDEST_WORDS = 8

interface RunRow extends SqlRow {
  id: string
  user_id: string
  dictation_id: string
  finished_at: string
  missed: string
  errors: number
  stars: number
}

export function requireDictation(id: string): Dictation {
  const dictation = findDictation(id)
  if (!dictation) throw notFound('Cette dictée est introuvable.')
  return dictation
}

/** Les essais terminés d'un élève, du plus ancien au plus récent. */
const finishedRuns = (tx: SqlReader, userId: string) =>
  tx.all<RunRow>(
    `SELECT * FROM dictation_runs
     WHERE user_id = ? AND finished_at IS NOT NULL ORDER BY finished_at, rowid`,
    [userId],
  )

function missedOf(run: RunRow): number[] {
  try {
    return JSON.parse(run.missed) as number[]
  } catch {
    return []
  }
}

/** Les mots manqués, une seule fois chacun. */
function missedWords(dictation: Dictation, run: RunRow): string[] {
  const words = wordsOf(dictation.text)
  const found = missedOf(run).flatMap((index) => words[index] ?? [])
  return [...new Map(found.map((word) => [word.toLocaleLowerCase('fr-FR'), word])).values()]
}

function toSummary(dictation: Dictation, rewards: RewardTable): DictationSummary {
  const { id, number, title, emoji, difficulty, teaser, text } = dictation
  return {
    id,
    number,
    title,
    emoji,
    difficulty,
    teaser,
    rewardXp: rewards[difficulty],
    wordCount: wordsOf(text).length,
  }
}

const toSheet = ({ focus, given, checks, segments }: Dictation): DictationSheet => ({
  focus,
  given,
  checks,
  segmentCount: segments.length,
})

const correctionOf = ({ text, notes }: Dictation) => ({ text, notes })

const bestOf = (runs: readonly RunRow[]) => ({
  runs: runs.length,
  bestStars: Math.max(0, ...runs.map((run) => run.stars)),
  bestErrors: runs.length > 0 ? Math.min(...runs.map((run) => run.errors)) : null,
})

/** Total des étoiles : la meilleure réalisation de chaque dictée. */
function totalStars(runs: readonly RunRow[]): number {
  return DICTATIONS.reduce(
    (sum, { id }) => sum + bestOf(runs.filter((run) => run.dictation_id === id)).bestStars,
    0,
  )
}

export function listForStudent(tx: SqlReader, userId: string): StudentDictationsResponse {
  const { rewards } = readGameSettings(tx)
  const all = finishedRuns(tx, userId)
  const dictations: StudentDictationSummary[] = []
  const wordsToReview: StudentDictationsResponse['wordsToReview'] = []
  for (const dictation of DICTATIONS) {
    const runs = all.filter((run) => run.dictation_id === dictation.id)
    dictations.push({ ...toSummary(dictation, rewards), ...bestOf(runs) })
    const last = runs.at(-1)
    if (last) {
      for (const word of missedWords(dictation, last)) {
        wordsToReview.push({ word, dictationId: dictation.id })
      }
    }
  }
  return { dictations, wordsToReview }
}

export function readForStudent(tx: SqlReader, userId: string, id: string): StudentDictationDetail {
  const dictation = requireDictation(id)
  const runs = finishedRuns(tx, userId).filter((run) => run.dictation_id === id)
  const last = runs.at(-1)
  return {
    ...toSummary(dictation, readGameSettings(tx).rewards),
    ...toSheet(dictation),
    ...bestOf(runs),
    // Le texte n'est envoyé d'emblée qu'à l'élève qui s'est déjà corrigé une fois.
    review: last ? { ...correctionOf(dictation), missed: missedOf(last) } : null,
  }
}

/** L'élève a posé son stylo : ouvre un essai, ou reprend celui qu'il n'a pas terminé. */
export function openCorrection(
  tx: SqlWriter,
  userId: string,
  id: string,
  now: Date,
): CorrectionResponse {
  const dictation = requireDictation(id)
  const open = tx.get<{ id: string }>(
    `SELECT id FROM dictation_runs
     WHERE user_id = ? AND dictation_id = ? AND finished_at IS NULL`,
    [userId, id],
  )
  const runId = open?.id ?? randomUUID()
  if (!open) {
    tx.run(
      'INSERT INTO dictation_runs (id, user_id, dictation_id, opened_at) VALUES (?, ?, ?, ?)',
      [runId, userId, id, now.toISOString()],
    )
  }
  return { runId, correction: correctionOf(dictation) }
}

/**
 * L'élève a compté ses mots faux : l'essai se termine et l'XP est créditée dans la
 * même transaction. La récompense ne tombe qu'une fois par dictée ; ensuite, seules
 * les étoiles gagnées au-delà du record rapportent encore.
 */
export function finishRun(
  tx: SqlWriter,
  userId: string,
  id: string,
  runId: string,
  missed: readonly number[],
  now: Date,
): DictationResult {
  const dictation = requireDictation(id)
  const run = tx.get<{ finished_at: string | null }>(
    'SELECT finished_at FROM dictation_runs WHERE id = ? AND user_id = ? AND dictation_id = ?',
    [runId, userId, id],
  )
  if (!run) throw notFound('Cet essai est introuvable.')
  if (run.finished_at !== null) {
    throw new ApiError(409, 'already_finished', 'Cet essai est déjà terminé.')
  }

  const words = wordsOf(dictation.text)
  const indexes = [...new Set(missed)].sort((a, b) => a - b)
  if (indexes.some((index) => index >= words.length)) {
    throw new ApiError(400, 'invalid_input', 'Certaines informations sont incorrectes.')
  }

  const before = finishedRuns(tx, userId)
  const best = bestOf(before.filter((other) => other.dictation_id === id))
  const xpBefore = totalsOf(tx, userId).xp
  const errors = indexes.length
  const stars = starsFor(errors)
  const at = now.toISOString()

  tx.run(
    'UPDATE dictation_runs SET finished_at = ?, missed = ?, errors = ?, stars = ? WHERE id = ?',
    [at, JSON.stringify(indexes), errors, stars, runId],
  )

  const first = best.runs === 0
  const reward = first ? readGameSettings(tx).rewards[dictation.difficulty] : 0
  const starXp = Math.max(0, stars - best.bestStars) * STAR_XP
  const addLine = (amount: number, reason: 'quest' | 'bonus', detail: string, mission: 0 | 1) =>
    tx.run(
      `INSERT INTO xp_entries (id, user_id, amount, reason, detail, mission_delta, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [randomUUID(), userId, amount, reason, detail, mission, at],
    )
  if (first) addLine(reward, 'quest', rewardDetail(id), 1)
  if (starXp > 0) addLine(starXp, 'bonus', starsDetail(id), 0)
  awardBadges(tx, userId, now)

  const total = reward + starXp
  return {
    errors,
    stars,
    previousBestStars: best.bestStars,
    first,
    record: best.bestErrors !== null && errors < best.bestErrors,
    xp: { reward, stars: starXp, total },
    level: { before: levelFromXp(xpBefore), after: levelFromXp(xpBefore + total) },
    totalStars: { before: totalStars(before), after: totalStars(finishedRuns(tx, userId)) },
    missedWords: [...new Set(indexes.map((index) => words[index]!))],
  }
}

// --- Espace admin ----------------------------------------------------------------------------

interface StudentRunRow extends RunRow {
  pseudo: string
  avatar: string
}

const activeStudentRuns = (tx: SqlReader) =>
  tx.all<StudentRunRow>(
    `SELECT dictation_runs.*, users.pseudo, users.avatar
     FROM dictation_runs JOIN users ON users.id = dictation_runs.user_id
     WHERE dictation_runs.finished_at IS NOT NULL
       AND users.role = 'student' AND users.is_active = 1
     ORDER BY users.pseudo_key, dictation_runs.finished_at, dictation_runs.rowid`,
  )

export function listForAdmin(tx: SqlReader): AdminDictationsResponse {
  const { rewards } = readGameSettings(tx)
  const runs = activeStudentRuns(tx)
  const students = tx.get<{ count: number }>(
    `SELECT COUNT(*) AS count FROM users WHERE role = 'student' AND is_active = 1`,
  )
  return {
    studentCount: students?.count ?? 0,
    dictations: DICTATIONS.map((dictation) => ({
      ...toSummary(dictation, rewards),
      completedBy: new Set(
        runs.filter((run) => run.dictation_id === dictation.id).map((run) => run.user_id),
      ).size,
    })),
  }
}

export function readForAdmin(tx: SqlReader, id: string): AdminDictationDetail {
  const dictation = requireDictation(id)
  const byStudent = new Map<string, StudentRunRow[]>()
  for (const run of activeStudentRuns(tx).filter((row) => row.dictation_id === id)) {
    byStudent.set(run.user_id, [...(byStudent.get(run.user_id) ?? []), run])
  }

  const results = [...byStudent.values()].map((runs): DictationStudentResult => {
    const last = runs.at(-1)!
    const best = bestOf(runs)
    return {
      studentId: last.user_id,
      pseudo: last.pseudo,
      avatar: last.avatar,
      runs: best.runs,
      bestStars: best.bestStars,
      bestErrors: best.bestErrors ?? 0,
      lastErrors: last.errors,
      lastFinishedAt: last.finished_at,
      missedWords: missedWords(dictation, last),
    }
  })

  const counts = new Map<number, number>()
  for (const runs of byStudent.values()) {
    for (const index of missedOf(runs.at(-1)!)) counts.set(index, (counts.get(index) ?? 0) + 1)
  }
  const tokens = tokenize(dictation.text).filter((token) => token.word !== null)
  const hardestWords = [...counts]
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, HARDEST_WORDS)
    .map(([index, students]) => ({ word: bareWord(tokens[index]?.text ?? ''), students }))

  return {
    ...toSummary(dictation, readGameSettings(tx).rewards),
    ...toSheet(dictation),
    correction: correctionOf(dictation),
    results,
    hardestWords,
  }
}
