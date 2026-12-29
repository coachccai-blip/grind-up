import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useParams } from 'react-router'
import {
  DICTATIONS_COUNT,
  INSTRUCTIONS_AUDIO,
  rankFor,
  readingAudio,
  STAR_XP,
  starsFor,
  THREE_STARS_ERRORS,
  TWO_STARS_ERRORS,
} from '../../../shared/rules/dictations'
import type {
  CorrectionResponse,
  DictationResult,
  StudentDictationDetail,
} from '../../../shared/schemas/dictations'
import { ApiError, errorMessage } from '../../lib/api'
import { Button, ButtonLink } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Checkbox } from '../../ui/Choice'
import { Chip } from '../../ui/Chip'
import { classes } from '../../ui/classes'
import { Emoji } from '../../ui/Emoji'
import { EmptyState } from '../../ui/EmptyState'
import { Notice } from '../../ui/Notice'
import { TextLink } from '../../ui/TextLink'
import { difficultyLabel, formatXp } from '../quests/QuestChips'
import { CorrectionText, Traps, WordPicker } from './CorrectionText'
import { useDictation, useFinishDictation, useOpenCorrection } from './dictations-api'
import { ReadingPlayer } from './ReadingPlayer'
import { SegmentPlayer } from './SegmentPlayer'
import { Stars } from './Stars'
import styles from './DictationPage.module.css'

/** Les cinq étapes d'une dictée, dans l'ordre. */
const STEPS = [
  { id: 'prepare', label: 'Préparer' },
  { id: 'listen', label: 'Écouter' },
  { id: 'write', label: 'Écrire' },
  { id: 'proofread', label: 'Relire' },
  { id: 'correct', label: 'Corriger' },
] as const
type Step = (typeof STEPS)[number]['id']

const MATERIAL = [
  'Une feuille de papier, avec ton prénom et la date',
  'Un stylo bleu ou noir pour écrire',
  'Un stylo vert pour te corriger',
  'Un endroit calme, ou des écouteurs',
  'Le correcteur et les autres onglets fermés',
]

export function DictationPage() {
  const { dictationId = '' } = useParams()
  // Une autre dictée repart de la première étape.
  return <Dictation key={dictationId} id={dictationId} />
}

function Dictation({ id }: { id: string }) {
  const query = useDictation(id)
  const open = useOpenCorrection(id)
  const finish = useFinishDictation(id)
  const [step, setStep] = useState<Step>('prepare')
  const [opened, setOpened] = useState<CorrectionResponse | null>(null)
  const [result, setResult] = useState<DictationResult | null>(null)

  // Chaque étape s'ouvre en haut de la page, son titre annoncé aux lecteurs d'écran.
  const heading = useRef<HTMLHeadingElement>(null)
  const place = result ? 'result' : step
  const shown = useRef<string>(place)
  useEffect(() => {
    if (shown.current === place) return
    shown.current = place
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [place])

  if (query.isPending) return <p>Chargement de la dictée…</p>
  const dictation = query.data
  if (!dictation) {
    return (
      <>
        <BackLink />
        {query.error instanceof ApiError && query.error.status === 404 ? (
          <EmptyState emoji="🎧" title="Dictée introuvable" pageTitle>
            <p>Cette dictée n’existe pas.</p>
          </EmptyState>
        ) : (
          <Notice tone="error">{errorMessage(query.error)}</Notice>
        )}
      </>
    )
  }

  const reveal = () =>
    open.mutate(undefined, {
      onSuccess: (response) => {
        setOpened(response)
        setStep('correct')
      },
    })
  const restart = () => {
    setResult(null)
    setOpened(null)
    setStep('prepare')
  }

  return (
    <>
      <BackLink />
      <header className={styles.header}>
        <div className={styles.tags}>
          <Chip>
            Dictée {dictation.number} sur {DICTATIONS_COUNT}
          </Chip>
          <Chip>{difficultyLabel(dictation.difficulty)}</Chip>
          {dictation.runs === 0 && <Chip tone="other">{formatXp(dictation.rewardXp)}</Chip>}
        </div>
        <h1>
          <Emoji symbol={dictation.emoji} /> {dictation.title}
        </h1>
        {dictation.runs > 0 && (
          <p className={styles.record}>
            <Stars count={dictation.bestStars} />
            <span>
              Ton record&nbsp;: {dictation.bestErrors} faute
              {(dictation.bestErrors ?? 0) > 1 ? 's' : ''}
            </span>
          </p>
        )}
      </header>

      {result ? (
        <Result result={result} dictation={dictation} heading={heading} onRestart={restart} />
      ) : (
        <>
          <ol className={styles.steps} aria-label="Étapes de la dictée">
            {STEPS.map(({ id: stepId, label }, index) => {
              const at = STEPS.findIndex((candidate) => candidate.id === step)
              return (
                <li
                  key={stepId}
                  aria-current={stepId === step ? 'step' : undefined}
                  className={classes(index < at && styles.past, index === at && styles.now)}
                >
                  <span className={styles.stepNumber} aria-hidden="true">
                    {index < at ? '✓' : index + 1}
                  </span>
                  <span>{label}</span>
                </li>
              )
            })}
          </ol>

          {step === 'prepare' && (
            <Prepare
              dictation={dictation}
              heading={heading}
              onReady={() => setStep('listen')}
              onSkip={() => setStep('proofread')}
            />
          )}
          {step === 'listen' && (
            <StepCard title="Écoute, stylo posé" heading={heading}>
              <p>
                Voici la dictée en entier. N’écris rien pour l’instant&nbsp;: cherche de quoi parle
                le texte, qui agit, et quand cela se passe.
              </p>
              <ReadingPlayer src={readingAudio(id)} label="Écouter toute la dictée" countListens />
              <Button variant="primary" fullWidth onClick={() => setStep('write')}>
                J’ai compris, je prends mon stylo
              </Button>
            </StepCard>
          )}
          {step === 'write' && (
            <StepCard title="À toi d’écrire" heading={heading}>
              <p>
                La voix dicte par petits groupes de mots, ponctuation comprise. Écris une ligne sur
                deux. Si tu perds le fil, mets en pause et réécoute.
              </p>
              <SegmentPlayer dictationId={id} count={dictation.segmentCount} />
              <Button variant="primary" fullWidth onClick={() => setStep('proofread')}>
                J’ai tout écrit, je me relis
              </Button>
            </StepCard>
          )}
          {step === 'proofread' && (
            <StepCard title="La chasse aux fautes" heading={heading}>
              <p>
                C’est ici que tu gagnes des étoiles. Réécoute le texte en suivant sur ta feuille,
                puis coche chaque vérification faite.
              </p>
              <ReadingPlayer src={readingAudio(id)} label="Réécouter toute la dictée" />
              <CheckList items={dictation.checks} />
              {open.isError && <Notice tone="error">{errorMessage(open.error)}</Notice>}
              <Button
                variant="primary"
                fullWidth
                busy={open.isPending}
                busyLabel="Ouverture…"
                onClick={reveal}
              >
                Je pose mon stylo, voir la correction
              </Button>
              <p className={styles.hint}>
                Après ce bouton, on ne change plus rien au stylo bleu&nbsp;: place au vert.
              </p>
            </StepCard>
          )}
          {step === 'correct' && opened && (
            <Correct
              opened={opened}
              heading={heading}
              busy={finish.isPending}
              error={finish.isError ? finish.error : null}
              onFinish={(missed) =>
                finish.mutate(
                  { runId: opened.runId, missed },
                  { onSuccess: (response) => setResult(response.result) },
                )
              }
            />
          )}
        </>
      )}
    </>
  )
}

const BackLink = () => (
  <p>
    <TextLink to="/dictees">Retour aux dictées</TextLink>
  </p>
)

type HeadingRef = React.RefObject<HTMLHeadingElement | null>

function StepCard({
  title,
  heading,
  children,
}: {
  title: string
  heading: HeadingRef
  children: ReactNode
}) {
  return (
    <Card className={styles.stack}>
      <h2 ref={heading} tabIndex={-1} className={styles.stepTitle}>
        {title}
      </h2>
      {children}
    </Card>
  )
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>
          <Checkbox label={item} />
        </li>
      ))}
    </ul>
  )
}

function Prepare({
  dictation,
  heading,
  onReady,
  onSkip,
}: {
  dictation: StudentDictationDetail
  heading: HeadingRef
  onReady: () => void
  onSkip: () => void
}) {
  const [ready, setReady] = useState<ReadonlySet<string>>(new Set())
  const left = MATERIAL.length - ready.size
  const toggle = (item: string) =>
    setReady((current) => {
      const next = new Set(current)
      if (!next.delete(item)) next.add(item)
      return next
    })

  return (
    <>
      <StepCard title="Prends une feuille et un stylo" heading={heading}>
        <p>{dictation.teaser}</p>
        <p>
          Cette dictée s’écrit sur papier, pas à l’écran. Installe-toi, puis coche chaque chose
          prête&nbsp;:
        </p>
        <ul>
          {MATERIAL.map((item) => (
            <li key={item}>
              <Checkbox label={item} checked={ready.has(item)} onChange={() => toggle(item)} />
            </li>
          ))}
        </ul>
        <ReadingPlayer src={INSTRUCTIONS_AUDIO.student} label="Écouter les consignes" />
        <Button variant="primary" fullWidth disabled={left > 0} onClick={onReady}>
          {left > 0
            ? `Encore ${left} chose${left > 1 ? 's' : ''} à préparer`
            : 'Tout est prêt, c’est parti'}
        </Button>
        <Button variant="quiet" fullWidth onClick={onSkip}>
          J’ai déjà écrit cette dictée en classe
        </Button>
      </StepCard>

      <Card className={styles.stack}>
        <h2>Ta mission</h2>
        <ul className={styles.focus}>
          {dictation.focus.map((point) => (
            <li key={point}>
              <Emoji symbol="🎯" /> {point}
            </li>
          ))}
        </ul>
        {dictation.given.length > 0 && (
          <p>
            Mots donnés, à recopier tels quels&nbsp;: <strong>{dictation.given.join(', ')}</strong>.
          </p>
        )}
        <p>
          3 étoiles&nbsp;: {THREE_STARS_ERRORS} fautes au plus. 2 étoiles&nbsp;: {TWO_STARS_ERRORS}{' '}
          au plus. 1 étoile&nbsp;: tu es allé au bout. Chaque nouvelle étoile rapporte{' '}
          {formatXp(STAR_XP)}.
        </p>
      </Card>

      {dictation.review && (
        <Card>
          <details>
            <summary className={styles.summary}>Revoir la correction</summary>
            <div className={styles.stack}>
              <p className={styles.hint}>
                Avant de refaire la dictée, referme cette correction. Les mots surlignés sont ceux
                que tu as manqués la dernière fois.
              </p>
              <CorrectionText correction={dictation.review} missed={dictation.review.missed} />
              <Traps notes={dictation.review.notes} />
            </div>
          </details>
        </Card>
      )}
    </>
  )
}

function Correct({
  opened,
  heading,
  busy,
  error,
  onFinish,
}: {
  opened: CorrectionResponse
  heading: HeadingRef
  busy: boolean
  error: unknown
  onFinish: (missed: number[]) => void
}) {
  const [missed, setMissed] = useState<ReadonlySet<number>>(new Set())
  const [checked, setChecked] = useState(false)
  const toggle = (word: number) =>
    setMissed((current) => {
      const next = new Set(current)
      if (!next.delete(word)) next.add(word)
      return next
    })
  const count = missed.size

  return (
    <>
      <StepCard title="Sors ton stylo vert" heading={heading}>
        <p>
          Compare ta feuille au texte, mot par mot. <strong>Touche chaque mot mal écrit</strong>,
          accents et majuscules compris, et corrige-le en vert. Les mots soulignés sont des pièges.
        </p>
        <WordPicker correction={opened.correction} missed={missed} onToggle={toggle} />
        <p className={styles.score} role="status">
          <Stars count={starsFor(count)} />
          <span>{count === 0 ? 'Aucune faute' : `${count} faute${count > 1 ? 's' : ''}`}</span>
        </p>
        <Checkbox
          label="J’ai vérifié toute ma feuille, honnêtement"
          hint="Une faute trouvée est une faute qu’on ne refera pas le jour du brevet."
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
        {error !== null && <Notice tone="error">{errorMessage(error)}</Notice>}
        <Button
          variant="primary"
          fullWidth
          disabled={!checked}
          busy={busy}
          busyLabel="Calcul…"
          onClick={() => onFinish([...missed])}
        >
          Terminer et compter mes étoiles
        </Button>
      </StepCard>
      <Card className={styles.stack}>
        <h2>Explication des pièges</h2>
        <Traps notes={opened.correction.notes} />
      </Card>
    </>
  )
}

const PRAISE: Record<number, string> = {
  3: 'Magistral\u00A0!',
  2: 'Très belle dictée\u00A0!',
  1: 'Tu es allé au bout, bravo\u00A0!',
}

function Result({
  result,
  dictation,
  heading,
  onRestart,
}: {
  result: DictationResult
  dictation: StudentDictationDetail
  heading: HeadingRef
  onRestart: () => void
}) {
  const { errors, stars, xp, level, totalStars } = result
  const rank = rankFor(totalStars.after).current
  const promoted = rank.stars > rankFor(totalStars.before).current.stars
  return (
    <>
      <Card tone="success" className={classes(styles.stack, styles.result)}>
        <Stars count={stars} big />
        <h2 ref={heading} tabIndex={-1} className={styles.stepTitle}>
          {PRAISE[stars]}
        </h2>
        <p>{errors === 0 ? 'Zéro faute.' : `${errors} faute${errors > 1 ? 's' : ''}.`}</p>
        {xp.total > 0 ? (
          <p className={styles.gain}>+{formatXp(xp.total)}</p>
        ) : (
          <p>
            Entraînement terminé. Bats ton record d’étoiles pour gagner encore de l’XP&nbsp;: ta
            série, elle, continue.
          </p>
        )}
        {xp.stars > 0 && xp.reward > 0 && (
          <p>
            {formatXp(xp.reward)} pour la dictée, {formatXp(xp.stars)} pour tes étoiles.
          </p>
        )}
        <ul className={styles.news}>
          {result.record && <li>🚀 Nouveau record sur cette dictée&nbsp;!</li>}
          {level.after > level.before && <li>🎉 Niveau {level.after} atteint&nbsp;!</li>}
          {promoted && (
            <li>
              {rank.emoji} Nouveau rang&nbsp;: {rank.label}
            </li>
          )}
        </ul>
      </Card>

      {result.missedWords.length > 0 && (
        <Card className={styles.stack}>
          <h2>Mots à apprivoiser</h2>
          <p>Recopie chacun trois fois au dos de ta feuille. Ils t’attendent dans ton carnet.</p>
          <ul className={styles.words}>
            {result.missedWords.map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>
        </Card>
      )}

      {dictation.review && (
        <Card>
          <details>
            <summary className={styles.summary}>Revoir la correction</summary>
            <div className={styles.stack}>
              <CorrectionText correction={dictation.review} missed={dictation.review.missed} />
              <Traps notes={dictation.review.notes} />
            </div>
          </details>
        </Card>
      )}

      <div className={styles.actions}>
        <ButtonLink to="/dictees" variant="primary" fullWidth>
          Continuer le parcours
        </ButtonLink>
        <Button fullWidth onClick={onRestart}>
          Refaire cette dictée
        </Button>
      </div>
    </>
  )
}
