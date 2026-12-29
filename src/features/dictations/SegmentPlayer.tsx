import { useEffect, useRef, useState } from 'react'
import { segmentAudio } from '../../../shared/rules/dictations'
import { Button } from '../../ui/Button'
import { Checkbox } from '../../ui/Choice'
import { Emoji } from '../../ui/Emoji'
import { Select } from '../../ui/Field'
import { Notice } from '../../ui/Notice'
import { useClip, useScreenAwake } from './clip'
import { AUDIO_ERROR } from './ReadingPlayer'
import styles from './players.module.css'

/**
 * Temps laissé pour écrire après chaque écoute : une part fixe, plus un multiple de
 * la durée entendue. Un groupe est dicté deux fois : ce temps compte donc double.
 */
const PACES = {
  slow: { label: 'Tranquille', factor: 3.2, rate: 0.9 },
  normal: { label: 'Normal', factor: 2.2, rate: 1 },
  exam: { label: 'Comme au brevet', factor: 1.5, rate: 1 },
} as const
type Pace = keyof typeof PACES
const BASE_PAUSE = 2

type Status = 'idle' | 'playing' | 'writing' | 'paused' | 'done'

const STATUS_TEXT: Record<Status, string> = {
  idle: 'Prêt quand tu veux.',
  playing: 'Écoute bien…',
  writing: 'Écris ce que tu as entendu.',
  paused: 'En pause.',
  done: 'Dictée terminée. Garde ton stylo\u00A0: place à la relecture.',
}

interface SegmentPlayerProps {
  dictationId: string
  count: number
}

/**
 * La dictée proprement dite, groupe de mots par groupe de mots. En mode
 * automatique, chaque groupe est lu deux fois, avec le temps d'écrire ; sinon,
 * c'est l'élève (ou l'accompagnant) qui avance.
 */
export function SegmentPlayer({ dictationId, count }: SegmentPlayerProps) {
  const clip = useClip()
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const [auto, setAuto] = useState(true)
  const [pace, setPace] = useState<Pace>('normal')
  const [pause, setPause] = useState(0)
  // Les réglages lus par une lecture en cours : un changement vaut dès le groupe suivant.
  const settings = useRef<{ auto: boolean; pace: Pace }>({ auto: true, pace: 'normal' })
  const timer = useRef<number | undefined>(undefined)
  useScreenAwake(auto && (status === 'playing' || status === 'writing'))
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const read = (position: number, repetition = 1) => {
    window.clearTimeout(timer.current)
    setIndex(position)
    setStatus('playing')
    clip.play(
      segmentAudio(dictationId, position),
      (seconds) => {
        const { factor } = PACES[settings.current.pace]
        const last = position === count - 1
        if (!settings.current.auto) {
          setStatus('writing')
          setPause(0)
          return
        }
        const wait = BASE_PAUSE + seconds * factor
        setPause(wait)
        setStatus('writing')
        timer.current = window.setTimeout(() => {
          if (repetition === 1) read(position, 2)
          else if (last) setStatus('done')
          else read(position + 1)
        }, wait * 1000)
      },
      PACES[settings.current.pace].rate,
    )
  }

  const stop = () => {
    window.clearTimeout(timer.current)
    clip.pause()
    setStatus('paused')
  }

  const running = status === 'playing' || (status === 'writing' && auto)
  const started = status !== 'idle'
  return (
    <div className={styles.player}>
      <p className={styles.counter}>
        Groupe {index + 1} sur {count}
      </p>
      <div
        className={styles.bar}
        role="progressbar"
        aria-label="Avancée de la dictée"
        aria-valuemin={0}
        aria-valuemax={count}
        aria-valuenow={status === 'done' ? count : index}
      >
        <div style={{ width: `${((status === 'done' ? count : index) / count) * 100}%` }} />
      </div>
      <p className={styles.status} role="status">
        {STATUS_TEXT[status]}
      </p>
      <div className={styles.pause} aria-hidden="true">
        {status === 'writing' && pause > 0 && (
          <div key={`${index}-${pause}`} style={{ animationDuration: `${pause}s` }} />
        )}
      </div>

      <Button
        variant="secondary"
        fullWidth
        onClick={() => (running ? stop() : read(status === 'done' ? 0 : index))}
      >
        <Emoji symbol={running ? '⏸️' : '▶️'} />
        {running
          ? 'Pause'
          : status === 'done'
            ? 'Reprendre du début'
            : started
              ? 'Réécouter ce groupe'
              : 'Lancer la dictée'}
      </Button>
      <div className={styles.pair}>
        <Button variant="quiet" disabled={index === 0} onClick={() => read(index - 1)}>
          Groupe précédent
        </Button>
        <Button
          variant="quiet"
          disabled={!started || index === count - 1}
          onClick={() => read(index + 1)}
        >
          Groupe suivant
        </Button>
      </div>

      <div className={styles.settings}>
        <Checkbox
          label="Avancer tout seul"
          hint="Chaque groupe est lu deux fois, avec le temps d’écrire."
          checked={auto}
          onChange={(event) => {
            const next = event.target.checked
            setAuto(next)
            settings.current = { ...settings.current, auto: next }
            // Une attente en cours n'a plus lieu d'être : à l'élève d'avancer.
            if (!next && status === 'writing') window.clearTimeout(timer.current)
          }}
        />
        <Select
          label="Rythme"
          value={pace}
          onChange={(event) => {
            const next = event.target.value as Pace
            setPace(next)
            settings.current = { ...settings.current, pace: next }
          }}
          options={Object.entries(PACES).map(([value, { label }]) => ({ value, label }))}
        />
      </div>
      {clip.failed && <Notice tone="error">{AUDIO_ERROR}</Notice>}
    </div>
  )
}
