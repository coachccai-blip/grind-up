import { useMemo } from 'react'
import { correctionTokens } from '../../../shared/rules/dictations'
import type { DictationCorrection, DictationNote } from '../../../shared/schemas/dictations'
import { classes } from '../../ui/classes'
import styles from './correction.module.css'

interface CorrectionTextProps {
  correction: DictationCorrection
  missed?: readonly number[]
  /** Texte agrandi, pour être projeté devant la classe. */
  large?: boolean
}

/** Le texte de la dictée à lire : pièges soulignés, mots manqués surlignés. */
export function CorrectionText({ correction, missed = [], large = false }: CorrectionTextProps) {
  const tokens = useMemo(() => correctionTokens(correction), [correction])
  return (
    <p className={classes(styles.text, large && styles.large)} lang="fr">
      {tokens.map((token, position) => (
        <span key={position}>
          {token.word !== null && missed.includes(token.word) ? (
            <mark className={styles.missed}>{token.text}</mark>
          ) : (
            <span className={token.trap ? styles.trap : undefined}>{token.text}</span>
          )}{' '}
        </span>
      ))}
    </p>
  )
}

interface WordPickerProps {
  correction: DictationCorrection
  missed: ReadonlySet<number>
  onToggle: (word: number) => void
}

/** Le même texte, mot à mot : l'élève touche chaque mot qu'il a mal écrit sur sa feuille. */
export function WordPicker({ correction, missed, onToggle }: WordPickerProps) {
  const tokens = useMemo(() => correctionTokens(correction), [correction])
  return (
    <div className={styles.picker} role="group" aria-label="Texte de la dictée, mot par mot">
      {tokens.map((token, position) => {
        const { word } = token
        if (word === null) return <span key={position}>{token.text}</span>
        const pressed = missed.has(word)
        return (
          <button
            key={position}
            type="button"
            aria-pressed={pressed}
            className={classes(
              styles.word,
              token.trap && styles.trap,
              pressed && styles.wordMissed,
            )}
            onClick={() => onToggle(word)}
          >
            {token.text}
          </button>
        )
      })}
    </div>
  )
}

/** Chaque piège de la dictée, avec sa règle. */
export function Traps({ notes }: { notes: readonly DictationNote[] }) {
  return (
    <dl className={styles.notes}>
      {notes.map((note) => (
        <div key={note.excerpt}>
          <dt>{note.excerpt}</dt>
          <dd>{note.rule}</dd>
        </div>
      ))}
    </dl>
  )
}
