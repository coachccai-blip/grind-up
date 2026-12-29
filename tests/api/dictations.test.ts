import { describe, expect, it } from 'vitest'
import { DICTATIONS } from '../../server/dictations/index.js'
import type {
  AdminDictationResponse,
  AdminDictationsResponse,
  CorrectionResponse,
  FinishDictationResponse,
  StudentDictationResponse,
  StudentDictationsResponse,
} from '../../shared/schemas/dictations.js'
import type { ApiErrorBody } from '../../shared/schemas/errors.js'
import type { LeaderboardResponse } from '../../shared/schemas/leaderboard.js'
import type { JournalResponse, ProgressResponse } from '../../shared/schemas/progress.js'
import { createTestApp, DAY, type TestClient } from '../helpers/test-app.js'

const first = DICTATIONS[0]!

async function openRun(student: TestClient, id = first.id) {
  return (await student.post<CorrectionResponse>(`/api/dictations/${id}/correction`)).body
}

async function doDictation(student: TestClient, missed: number[], id = first.id) {
  const { runId } = await openRun(student, id)
  const response = await student.post<FinishDictationResponse>(
    `/api/dictations/${id}/runs/${runId}`,
    { missed },
  )
  expect(response.status).toBe(200)
  return response.body.result
}

async function scene() {
  const test = createTestApp()
  const admin = test.client()
  const student = test.client()
  await admin.signUpAdmin()
  await student.signUpStudent('Léa')
  return { ...test, admin, student }
}

describe('dictées de l’élève', () => {
  it('sont toutes disponibles, sans jamais montrer leur texte avant la correction', async () => {
    const { student } = await scene()
    const list = await student.get<StudentDictationsResponse>('/api/dictations')
    expect(list.body.dictations.map(({ id }) => id)).toEqual(DICTATIONS.map(({ id }) => id))
    expect(list.body.dictations[0]).toMatchObject({ runs: 0, bestStars: 0, bestErrors: null })

    for (const dictation of DICTATIONS) {
      const detail = await student.get<StudentDictationResponse>(`/api/dictations/${dictation.id}`)
      expect(detail.body.dictation.segmentCount).toBe(dictation.segments.length)
      expect(detail.body.dictation.review).toBeNull()
      const sent = JSON.stringify([list.body, detail.body])
      for (const { excerpt } of dictation.notes) expect(sent).not.toContain(excerpt)
    }
  })

  it('montre le texte et ses pièges quand l’élève pose son stylo', async () => {
    const { student } = await scene()
    const opened = await openRun(student)
    expect(opened.correction).toEqual({ text: first.text, notes: first.notes })
    // Redemandée, la correction reprend le même essai.
    expect((await openRun(student)).runId).toBe(opened.runId)
  })

  it('crédite la récompense une seule fois, puis seulement les nouvelles étoiles', async () => {
    const { student } = await scene()
    const nine = Array.from({ length: 9 }, (_, index) => index)

    const one = await doDictation(student, nine)
    expect(one).toMatchObject({ errors: 9, stars: 1, first: true, record: false })
    expect(one.xp).toEqual({ reward: 50, stars: 10, total: 60 })
    expect(one.missedWords.slice(0, 4)).toEqual(['Au', 'petit', 'matin', 'la'])

    const better = await doDictation(student, [3])
    expect(better).toMatchObject({ stars: 3, previousBestStars: 1, first: false, record: true })
    expect(better.xp).toEqual({ reward: 0, stars: 20, total: 20 })
    expect(better.totalStars).toEqual({ before: 1, after: 3 })

    const worse = await doDictation(student, nine)
    expect(worse.xp.total).toBe(0)
    expect(worse.totalStars).toEqual({ before: 3, after: 3 })

    const { progress } = (await student.get<ProgressResponse>('/api/progress')).body
    expect(progress).toMatchObject({ xp: 80, missions: 1 })
    const list = (await student.get<StudentDictationsResponse>('/api/dictations')).body
    expect(list.dictations[0]).toMatchObject({ runs: 3, bestStars: 3, bestErrors: 1 })
    // Le carnet suit le dernier essai.
    expect(list.wordsToReview).toHaveLength(9)
  })

  it('refuse de terminer deux fois le même essai', async () => {
    const { student } = await scene()
    const { runId } = await openRun(student)
    const path = `/api/dictations/${first.id}/runs/${runId}`
    expect((await student.post(path, { missed: [] })).status).toBe(200)
    const again = await student.post<ApiErrorBody>(path, { missed: [] })
    expect(again.status).toBe(409)
    const { progress } = (await student.get<ProgressResponse>('/api/progress')).body
    expect(progress.xp).toBe(80)
  })

  it('refuse l’essai d’un autre, un mot inexistant ou une dictée inconnue', async () => {
    const { client, student } = await scene()
    const other = client()
    await other.signUpStudent('Tom')
    const { runId } = await openRun(student)
    const path = `/api/dictations/${first.id}/runs/${runId}`
    expect((await other.post(path, { missed: [] })).status).toBe(404)
    expect((await student.post(path, { missed: [400] })).status).toBe(400)
    expect((await student.post(path, { missed: [-1] })).status).toBe(400)
    expect((await student.get('/api/dictations/inconnue')).status).toBe(404)
    expect(
      (await student.post(`/api/dictations/le-nouveau/runs/${runId}`, { missed: [] })).status,
    ).toBe(404)
  })

  it('compte dans le journal, la série, les badges et le classement', async () => {
    const { student, admin, advance } = await scene()
    await doDictation(student, [])
    advance(DAY)
    await doDictation(student, [])

    const { progress } = (await student.get<ProgressResponse>('/api/progress')).body
    expect(progress.streak).toEqual({ current: 2, best: 2 })
    expect(progress.celebration?.badges).toEqual(['dictation_first'])
    const journal = (await student.get<JournalResponse>('/api/progress/journal')).body.entries
    expect(journal.map(({ label }) => label).sort()).toEqual([
      'Dictée\u00A0: Le port au petit matin',
      'Étoiles de dictée\u00A0: Le port au petit matin',
    ])
    const board = (await student.get<LeaderboardResponse>('/api/leaderboard?period=all')).body
    expect(board.entries.find((entry) => entry.isYou)).toMatchObject({ missions: 1, xp: 80 })
    const csv = await admin.get<string>('/api/admin/export/xp-journal.csv')
    expect(csv.body).toContain('Le port au petit matin')
  })

  it('donne Plume d’or et Constellation au bout du parcours', async () => {
    const { student } = await scene()
    for (const { id } of DICTATIONS) await doDictation(student, [], id)
    const { progress } = (await student.get<ProgressResponse>('/api/progress')).body
    const earned = progress.badges.filter((badge) => badge.earnedAt).map((badge) => badge.code)
    expect(earned).toEqual(
      expect.arrayContaining([
        'dictation_first',
        'dictation_stars',
        'dictation_all',
        'dictation_boss',
      ]),
    )
    // 3 faciles, 4 moyennes, 2 difficiles, 11 épiques, et 60 étoiles.
    expect(progress.xp).toBe(3 * 50 + 4 * 100 + 2 * 200 + 11 * 400 + 600)
  })

  it('sont fermées aux visiteurs et à l’admin', async () => {
    const { client, admin } = await scene()
    for (const path of ['/api/dictations', `/api/dictations/${first.id}`]) {
      expect((await client().get(path)).status).toBe(401)
      expect((await admin.get(path)).status).toBe(403)
    }
    for (const path of [
      `/api/dictations/${first.id}/correction`,
      `/api/dictations/${first.id}/runs/x`,
    ]) {
      expect((await client().post(path)).status).toBe(401)
      expect((await admin.post(path)).status).toBe(403)
    }
  })
})

describe('dictées de l’admin', () => {
  it('donnent le texte, les résultats et les mots les plus manqués', async () => {
    const { admin, student, client } = await scene()
    const tom = client()
    await tom.signUpStudent('Tom')
    await doDictation(student, [1, 5])
    await doDictation(tom, [5])

    const list = (await admin.get<AdminDictationsResponse>('/api/admin/dictations')).body
    expect(list.studentCount).toBe(2)
    expect(list.dictations[0]!.completedBy).toBe(2)

    const { dictation } = (
      await admin.get<AdminDictationResponse>(`/api/admin/dictations/${first.id}`)
    ).body
    expect(dictation.correction.text).toBe(first.text)
    expect(dictation.results.map(({ pseudo, lastErrors }) => [pseudo, lastErrors])).toEqual([
      ['Léa', 2],
      ['Tom', 1],
    ])
    expect(dictation.hardestWords).toEqual([
      { word: 'enveloppait', students: 2 },
      { word: 'petit', students: 1 },
    ])
  })
})
