import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Lecture d'un son, avec un seul élément audio réutilisé. Sur iPhone, un élément
 * lancé une première fois par un geste de l'utilisateur peut ensuite enchaîner
 * d'autres sons tout seul : c'est ce qui permet la dictée automatique.
 */
export function useClip() {
  const element = useRef<HTMLAudioElement | null>(null)
  const [failed, setFailed] = useState(false)

  const audio = useCallback(() => {
    element.current ??= new Audio()
    return element.current
  }, [])

  const start = useCallback(
    (player: HTMLAudioElement) => {
      setFailed(false)
      player.play().catch((error: unknown) => {
        // Une lecture interrompue par une autre n'est pas une panne.
        if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true)
      })
    },
    [setFailed],
  )

  /** Lance un son depuis le début ; `onEnd` reçoit la durée entendue, en secondes. */
  const play = useCallback(
    (src: string, onEnd: (seconds: number) => void, rate = 1) => {
      const player = audio()
      player.onended = () => onEnd(player.duration / rate)
      player.src = src
      player.defaultPlaybackRate = rate
      player.playbackRate = rate
      start(player)
    },
    [audio, start],
  )

  const pause = useCallback(() => element.current?.pause(), [])
  const resume = useCallback(() => start(audio()), [audio, start])

  useEffect(
    () => () => {
      if (!element.current) return
      element.current.onended = null
      element.current.pause()
    },
    [],
  )

  return { play, pause, resume, failed, setFailed, audio }
}

/** Garde l'écran allumé : pendant une dictée automatique, l'élève écrit sans toucher son téléphone. */
export function useScreenAwake(active: boolean): void {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return
    let released = false
    let lock: WakeLockSentinel | null = null
    navigator.wakeLock.request('screen').then(
      (sentinel) => {
        if (released) void sentinel.release()
        else lock = sentinel
      },
      () => undefined,
    )
    return () => {
      released = true
      void lock?.release()
    }
  }, [active])
}
