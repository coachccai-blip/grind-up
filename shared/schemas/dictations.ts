import { z } from 'zod'
import type { QuestDifficulty } from '../rules/quests.js'

/** Échanges autour des dictées. L'élève n'en reçoit le texte que pour se corriger. */
export interface DictationNote {
  /** Extrait exact du texte. */
  excerpt: string
  rule: string
}

export interface DictationSummary {
  id: string
  number: number
  title: string
  emoji: string
  difficulty: QuestDifficulty
  teaser: string
  /** XP de la première réalisation, d'après le barème de l'admin. */
  rewardXp: number
  wordCount: number
}

export interface StudentDictationSummary extends DictationSummary {
  /** Nombre de fois où l'élève l'a terminée. */
  runs: number
  bestStars: number
  /** Plus petit nombre de mots faux, ou null s'il ne l'a jamais terminée. */
  bestErrors: number | null
}

/** Ce qu'il faut pour écouter la dictée, sans son texte. */
export interface DictationSheet {
  focus: string[]
  given: string[]
  checks: string[]
  segmentCount: number
}

export interface DictationCorrection {
  text: string
  notes: DictationNote[]
}

export interface StudentDictationDetail extends StudentDictationSummary, DictationSheet {
  /** Dernière correction de l'élève, s'il a déjà terminé la dictée ; sinon null. */
  review: (DictationCorrection & { missed: number[] }) | null
}

export interface WordToReview {
  word: string
  dictationId: string
}

export interface StudentDictationsResponse {
  dictations: StudentDictationSummary[]
  /** Les mots manqués à la dernière tentative de chaque dictée. */
  wordsToReview: WordToReview[]
}

export interface StudentDictationResponse {
  dictation: StudentDictationDetail
}

/** L'élève a posé son stylo : un essai est ouvert et le texte lui est montré. */
export interface CorrectionResponse {
  runId: string
  correction: DictationCorrection
}

/** Les rangs des mots faux, comptés par l'élève. */
export const finishDictationSchema = z.object({
  missed: z.array(z.number().int().min(0).max(500)).max(500),
})
export type FinishDictationRequest = z.infer<typeof finishDictationSchema>

export interface DictationResult {
  errors: number
  stars: number
  previousBestStars: number
  /** Vrai la première fois que l'élève termine cette dictée. */
  first: boolean
  /** Vrai s'il fait moins de fautes que son record. */
  record: boolean
  xp: { reward: number; stars: number; total: number }
  level: { before: number; after: number }
  totalStars: { before: number; after: number }
  missedWords: string[]
}

export interface FinishDictationResponse {
  result: DictationResult
  dictation: StudentDictationDetail
}

// --- Espace admin ----------------------------------------------------------------------------

export interface AdminDictationSummary extends DictationSummary {
  /** Nombre d'élèves actifs qui l'ont terminée. */
  completedBy: number
}

export interface AdminDictationsResponse {
  dictations: AdminDictationSummary[]
  studentCount: number
}

export interface DictationStudentResult {
  studentId: string
  pseudo: string
  avatar: string
  runs: number
  bestStars: number
  bestErrors: number
  lastErrors: number
  lastFinishedAt: string
  missedWords: string[]
}

export interface AdminDictationDetail extends DictationSummary, DictationSheet {
  correction: DictationCorrection
  results: DictationStudentResult[]
  /** Les mots les plus souvent manqués à la dernière tentative de chaque élève. */
  hardestWords: { word: string; students: number }[]
}

export interface AdminDictationResponse {
  dictation: AdminDictationDetail
}
