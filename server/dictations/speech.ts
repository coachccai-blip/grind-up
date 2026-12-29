import { INSTRUCTIONS_AUDIO, readingAudio, segmentAudio } from '../../shared/rules/dictations.js'
import { DICTATIONS } from './index.js'

/**
 * Ce que dit la voix pour un groupe de mots : le texte, ponctuation comprise,
 * comme un professeur qui dicte (« … le port, point »).
 */
const SPOKEN: readonly (readonly [RegExp, string])[] = [
  [/«\s*/g, 'ouvrez les guillemets, '],
  [/\s*»/g, ', fermez les guillemets, '],
  [/\s*\?/g, ', point d’interrogation, '],
  [/\s*!/g, ', point d’exclamation, '],
  [/\s*;/g, ', point virgule, '],
  [/\s*:/g, ', deux points, '],
  [/\./g, ', point, '],
]

export function spokenSegment(segment: string): string {
  // Les virgules d'abord : celles que l'on ajoute ensuite ne sont que des respirations.
  let spoken = segment.replace(/\s*,/g, '\u0000')
  for (const [mark, words] of SPOKEN) spoken = spoken.replace(mark, words)
  return `${spoken
    .replaceAll('\u0000', ', virgule, ')
    .replace(/[\s,]*,\s*/g, ', ')
    .replace(/[,\s]+$/, '')
    .replace(/\s+/g, ' ')
    .trim()}.`
}

/** Les consignes enregistrées, dites avant la dictée. */
export const SPOKEN_INSTRUCTIONS = {
  classe:
    'Bonjour à tous. Prenez une feuille de papier et un stylo. Écrivez votre prénom et la date en haut de la feuille. Rangez vos cahiers et vos téléphones. Vous écrirez une ligne sur deux. Je vais d’abord lire le texte en entier : posez vos stylos, et écoutez. Ensuite, je dicterai chaque groupe de mots deux fois, avec la ponctuation. Enfin, je relirai le texte, et vous aurez le temps de vous corriger. Bonne dictée !',
  eleve:
    'Prends une feuille de papier et un stylo. Écris ton prénom et la date en haut de la feuille. Installe-toi au calme. Tu écriras une ligne sur deux. D’abord, écoute le texte en entier, sans écrire. Ensuite, je dicterai chaque groupe de mots deux fois, avec la ponctuation. Tu peux mettre en pause et réécouter quand tu veux. À la fin, relis-toi bien avant d’ouvrir la correction. Bonne dictée !',
} as const

export interface Recording {
  /** Adresse du fichier sur le site. */
  path: string
  text: string
  /** 1 pour un débit de conversation ; moins, pour une lecture posée. */
  speed: number
}

/** Tout ce qu'il faut enregistrer : les consignes, puis chaque dictée, entière et par groupes. */
export function recordings(): Recording[] {
  return [
    { path: INSTRUCTIONS_AUDIO.class, text: SPOKEN_INSTRUCTIONS.classe, speed: 0.85 },
    { path: INSTRUCTIONS_AUDIO.student, text: SPOKEN_INSTRUCTIONS.eleve, speed: 0.85 },
    ...DICTATIONS.flatMap(({ id, text, segments }) => [
      { path: readingAudio(id), text: readAloud(text), speed: 0.8 },
      ...segments.map((segment, index) => ({
        path: segmentAudio(id, index),
        text: spokenSegment(segment),
        speed: 0.7,
      })),
    ]),
  ]
}

/** La lecture suivie : sans guillemets, que la voix ne dit pas. */
const readAloud = (text: string) =>
  text
    .replace(/[«»]/g, '')
    .replace(/\s+([,.])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
