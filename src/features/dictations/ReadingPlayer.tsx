import { useState } from 'react'
import { Button } from '../../ui/Button'
import { Emoji } from '../../ui/Emoji'
import { Notice } from '../../ui/Notice'
import { useClip } from './clip'
import styles from './players.module.css'

interface ReadingPlayerProps {
  src: string
  /** Libellé du bouton : ce que l'on va entendre. */
  label: string
  /** Compte les écoutes complètes. */
  countListens?: boolean
}

export const AUDIO_ERROR =
  'Le son n’a pas pu être lu. Vérifie ta connexion et le volume, puis réessaie.'

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** Lecture d'un son en entier : écouter, mettre en pause, réécouter autant de fois qu'on veut. */
export function ReadingPlayer({ src, label, countListens = false }: ReadingPlayerProps) {
  const clip = useClip()
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle')
  const [listens, setListens] = useState(0)
  const [time, setTime] = useState({ at: 0, total: 0 })

  const listen = () => {
    clip.audio().ontimeupdate = () => {
      const { currentTime, duration } = clip.audio()
      setTime({ at: currentTime, total: Number.isFinite(duration) ? duration : 0 })
    }
    setStatus('playing')
    clip.play(src, () => {
      setStatus('idle')
      setListens((count) => count + 1)
    })
  }
  const toggle = () => {
    if (status === 'playing') {
      clip.pause()
      setStatus('paused')
    } else if (status === 'paused' && !clip.failed) {
      clip.resume()
      setStatus('playing')
    } else {
      listen()
    }
  }

  const action = status === 'playing' ? 'Pause' : status === 'paused' ? 'Reprendre' : label
  return (
    <div className={styles.player}>
      <div className={styles.controls}>
        <Button onClick={toggle}>
          <Emoji symbol={status === 'playing' ? '⏸️' : '▶️'} />
          {action}
        </Button>
        {status !== 'idle' && (
          <Button variant="quiet" onClick={listen}>
            Depuis le début
          </Button>
        )}
      </div>
      {time.total > 0 && (
        <div className={styles.track} aria-hidden="true">
          <div className={styles.bar}>
            <div style={{ width: `${(time.at / time.total) * 100}%` }} />
          </div>
          <span>
            {clock(time.at)} / {clock(time.total)}
          </span>
        </div>
      )}
      {countListens && listens > 0 && (
        <p className={styles.hint} role="status">
          {listens === 1 ? 'Écoutée une fois.' : `Écoutée ${listens} fois.`} Tu peux recommencer
          autant que tu veux.
        </p>
      )}
      {clip.failed && <Notice tone="error">{AUDIO_ERROR}</Notice>}
    </div>
  )
}
