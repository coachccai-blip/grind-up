import { defineDictation, type Dictation } from './authoring.js'
import { DICTATION_SOURCES } from './content.js'

/**
 * Les dictées, dans l'ordre du parcours. Leur texte fait partie du code du
 * serveur : un élève ne le reçoit qu'au moment de se corriger.
 */
export const DICTATIONS: readonly Dictation[] = DICTATION_SOURCES.map(defineDictation)

export const findDictation = (id: string): Dictation | undefined =>
  DICTATIONS.find((dictation) => dictation.id === id)
