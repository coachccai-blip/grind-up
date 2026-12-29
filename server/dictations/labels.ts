import { findDictation } from './index.js'

/**
 * L'XP d'une dictée passe par le même journal que celle des quêtes, sans
 * assignation : le détail de la ligne dit de quelle dictée elle vient.
 */
const REWARD = 'dictation:'
const STARS = 'dictation-stars:'

export const rewardDetail = (id: string) => `${REWARD}${id}`
export const starsDetail = (id: string) => `${STARS}${id}`

/** Ce qu'une ligne du journal dit d'une dictée, ou null si elle n'en vient pas. */
export function dictationLine(
  detail: string | null,
): { title: string; stars: boolean; label: string } | null {
  const stars = detail?.startsWith(STARS) ?? false
  if (!stars && !detail?.startsWith(REWARD)) return null
  const id = detail!.slice((stars ? STARS : REWARD).length)
  const title = findDictation(id)?.title ?? 'Dictée retirée'
  return {
    title,
    stars,
    label: stars ? `Étoiles de dictée\u00A0: ${title}` : `Dictée\u00A0: ${title}`,
  }
}
