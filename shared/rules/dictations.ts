/**
 * Règles des dictées, communes au serveur et à l'interface : découpage du texte
 * en mots, étoiles, rangs. L'élève écrit sur papier et se corrige lui-même : il
 * touche ses mots faux dans le texte, et le nombre de mots faux fait ses étoiles.
 */
export interface TextToken {
  text: string
  /** Rang du mot dans le texte, ou null pour un signe de ponctuation isolé. */
  word: number | null
}

const EDGE_PUNCTUATION = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu

/** Le mot seul, sans la ponctuation qui l'entoure. */
export const bareWord = (token: string) => token.replace(EDGE_PUNCTUATION, '')

/** Découpe un texte aux espaces, insécables comprises, et numérote ses mots. */
export function tokenize(text: string): TextToken[] {
  let next = 0
  return text
    .split(/\s+/u)
    .filter((part) => part !== '')
    .map((part) => ({ text: part, word: bareWord(part) === '' ? null : next++ }))
}

export const wordsOf = (text: string): string[] =>
  tokenize(text)
    .filter((token) => token.word !== null)
    .map((token) => bareWord(token.text))

export const MAX_STARS = 3
/** Nombre de mots faux au plus pour chaque étoile ; finir la dictée donne la première. */
export const THREE_STARS_ERRORS = 3
export const TWO_STARS_ERRORS = 8

export function starsFor(errors: number): number {
  if (errors <= THREE_STARS_ERRORS) return 3
  return errors <= TWO_STARS_ERRORS ? 2 : 1
}

/** XP de chaque étoile gagnée au-delà du record de l'élève sur cette dictée. */
export const STAR_XP = 10

export interface DictationRank {
  stars: number
  label: string
  emoji: string
}

/** Rangs du parcours, selon le total d'étoiles. */
export const DICTATION_RANKS: readonly DictationRank[] = [
  { stars: 0, label: 'Plume en herbe', emoji: '🌱' },
  { stars: 5, label: 'Plume agile', emoji: '🪶' },
  { stars: 12, label: 'Fine plume', emoji: '✒️' },
  { stars: 20, label: 'Plume de maître', emoji: '📜' },
  { stars: 30, label: 'Légende du brevet', emoji: '🏆' },
  { stars: 45, label: 'Dompteur de boss', emoji: '🐉' },
  { stars: 60, label: 'Plume immortelle', emoji: '👑' },
]

export function rankFor(stars: number): { current: DictationRank; next: DictationRank | null } {
  let index = 0
  DICTATION_RANKS.forEach((rank, position) => {
    if (stars >= rank.stars) index = position
  })
  return { current: DICTATION_RANKS[index]!, next: DICTATION_RANKS[index + 1] ?? null }
}

const AUDIO_ROOT = '/dictees'
export const readingAudio = (id: string) => `${AUDIO_ROOT}/${id}/lecture.mp3`
export const segmentAudio = (id: string, index: number) =>
  `${AUDIO_ROOT}/${id}/groupe-${String(index + 1).padStart(2, '0')}.mp3`

/** Les consignes dites par la voix : une version pour la classe, une pour l'élève seul. */
export const INSTRUCTIONS_AUDIO = {
  class: `${AUDIO_ROOT}/consignes-classe.mp3`,
  student: `${AUDIO_ROOT}/consignes-eleve.mp3`,
} as const

/** Nombre de dictées ; un test le compare au contenu du serveur. */
export const DICTATIONS_COUNT = 20

/** Les deux ensembles de dictées, dans l'ordre : le premier numéro de chacun. */
export const DICTATION_CHAPTERS = [
  {
    first: 1,
    title: 'Le parcours',
    emoji: '🗺️',
    hint: 'Dix étapes, de la plus accessible au boss final.',
  },
  {
    first: 11,
    title: 'L’arène des boss',
    emoji: '🐉',
    hint: 'Dix brevets blancs, tous au niveau de l’épreuve. Dans l’ordre que tu veux.',
  },
] as const

/** Range les dictées par ensemble ; un ensemble vide n'apparaît pas. */
export function byChapter<Item extends { number: number }>(dictations: readonly Item[]) {
  return DICTATION_CHAPTERS.map((chapter, index) => ({
    ...chapter,
    dictations: dictations.filter(
      ({ number }) =>
        number >= chapter.first && number < (DICTATION_CHAPTERS[index + 1]?.first ?? Infinity),
    ),
  })).filter((chapter) => chapter.dictations.length > 0)
}

export interface CorrectionToken extends TextToken {
  /** Vrai si le mot fait partie d'un piège expliqué sous le texte. */
  trap: boolean
}

/** Le texte d'une correction, mot par mot, avec ses pièges repérés. */
export function correctionTokens(correction: {
  text: string
  notes: readonly { excerpt: string }[]
}): CorrectionToken[] {
  const tokens = tokenize(correction.text)
  const bare = tokens.map((token) => bareWord(token.text))
  const traps = new Set<number>()
  for (const { excerpt } of correction.notes) {
    const wanted = tokenize(excerpt).map((token) => bareWord(token.text))
    const start = bare.findIndex((_, at) => wanted.every((word, step) => bare[at + step] === word))
    if (start >= 0) wanted.forEach((_, step) => traps.add(start + step))
  }
  return tokens.map((token, position) => ({ ...token, trap: traps.has(position) }))
}
