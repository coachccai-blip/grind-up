import type { QuestDifficulty } from '../../shared/rules/quests.js'
import type { DictationNote } from '../../shared/schemas/dictations.js'
import { typography } from '../library/typography.js'

/**
 * Outils de rédaction d'une dictée. Le texte se tape avec des espaces ordinaires ;
 * une barre « / » sépare les groupes de mots, tels que la voix les dicte.
 */
export interface DictationSource {
  /** Identifiant lisible : il figure dans l'adresse de l'écran et des audios, et ne change plus. */
  id: string
  title: string
  emoji: string
  difficulty: QuestDifficulty
  /** Une phrase qui donne envie, sans rien révéler du texte. */
  teaser: string
  /** Les points de langue travaillés, montrés avant la dictée. */
  focus: readonly string[]
  /** Les noms propres et mots difficiles, écrits au tableau comme au brevet. */
  given: readonly string[]
  /** Ce qu'il faut vérifier à la relecture, sans citer le texte. */
  checks: readonly string[]
  text: string
  /** Les pièges expliqués : un extrait exact du texte, puis la règle. */
  notes: readonly (readonly [excerpt: string, rule: string])[]
}

export interface Dictation {
  id: string
  number: number
  title: string
  emoji: string
  difficulty: QuestDifficulty
  teaser: string
  focus: string[]
  given: string[]
  checks: string[]
  /** Les groupes de mots, dans l'ordre où ils sont dictés. */
  segments: string[]
  text: string
  notes: DictationNote[]
}

export function defineDictation(source: DictationSource, index: number): Dictation {
  const segments = source.text
    .split('/')
    .map((segment) => typography(segment.replace(/\s+/g, ' ').trim()))
  return {
    id: source.id,
    number: index + 1,
    title: typography(source.title),
    emoji: source.emoji,
    difficulty: source.difficulty,
    teaser: typography(source.teaser),
    focus: source.focus.map(typography),
    given: source.given.map(typography),
    checks: source.checks.map(typography),
    segments,
    text: segments.join(' '),
    notes: source.notes.map(([excerpt, rule]) => ({
      excerpt: typography(excerpt),
      rule: typography(rule),
    })),
  }
}
