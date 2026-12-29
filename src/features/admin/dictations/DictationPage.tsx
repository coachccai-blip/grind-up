import { useState } from 'react'
import { useParams } from 'react-router'
import { INSTRUCTIONS_AUDIO, readingAudio } from '../../../../shared/rules/dictations'
import type { AdminDictationDetail } from '../../../../shared/schemas/dictations'
import { ApiError, errorMessage } from '../../../lib/api'
import { formatDateTime } from '../../../lib/dates'
import { Avatar } from '../../../ui/Avatar'
import { Button } from '../../../ui/Button'
import { Card } from '../../../ui/Card'
import { Chip } from '../../../ui/Chip'
import { Emoji } from '../../../ui/Emoji'
import { EmptyState } from '../../../ui/EmptyState'
import { Notice } from '../../../ui/Notice'
import { TextLink } from '../../../ui/TextLink'
import { CorrectionText, Traps } from '../../dictations/CorrectionText'
import { ReadingPlayer } from '../../dictations/ReadingPlayer'
import { SegmentPlayer } from '../../dictations/SegmentPlayer'
import { Stars } from '../../dictations/Stars'
import { difficultyLabel } from '../../quests/QuestChips'
import styles from './dictations.module.css'
import { useAdminDictation } from './dictations-api'

/** Une dictée en classe : consignes, lecture, dictée, relecture, correction projetée, résultats. */
export function AdminDictationPage() {
  const { dictationId = '' } = useParams()
  const query = useAdminDictation(dictationId)
  return (
    <>
      <p>
        <TextLink to="/admin/dictees">Retour aux dictées</TextLink>
      </p>
      {query.isPending && <p>Chargement de la dictée…</p>}
      {query.isError &&
        (query.error instanceof ApiError && query.error.status === 404 ? (
          <EmptyState emoji="🎧" title="Dictée introuvable" pageTitle>
            <p>Cette dictée n’existe pas.</p>
          </EmptyState>
        ) : (
          <Notice tone="error">{errorMessage(query.error)}</Notice>
        ))}
      {query.data && <ClassSession key={query.data.id} dictation={query.data} />}
    </>
  )
}

function ClassSession({ dictation }: { dictation: AdminDictationDetail }) {
  const [revealed, setRevealed] = useState(false)
  return (
    <>
      <header className={styles.stack}>
        <div className={styles.tags}>
          <Chip>Dictée {dictation.number}</Chip>
          <Chip>{difficultyLabel(dictation.difficulty)}</Chip>
          <Chip>{dictation.wordCount} mots</Chip>
        </div>
        <h1>
          <Emoji symbol={dictation.emoji} /> {dictation.title}
        </h1>
      </header>

      <Card className={styles.stack}>
        <h2>1. Les consignes</h2>
        <p>À lire, à projeter ou à faire écouter&nbsp;:</p>
        <ul className={styles.instructions}>
          <li>Prenez une feuille de papier et un stylo.</li>
          <li>Écrivez votre prénom et la date en haut de la feuille.</li>
          <li>Rangez vos cahiers et vos téléphones.</li>
          <li>Écrivez une ligne sur deux, pour pouvoir vous corriger.</li>
        </ul>
        {dictation.given.length > 0 && (
          <p>
            À écrire au tableau&nbsp;: <strong>{dictation.given.join(', ')}</strong>.
          </p>
        )}
        <ReadingPlayer src={INSTRUCTIONS_AUDIO.class} label="Faire écouter les consignes" />
      </Card>

      <Card className={styles.stack}>
        <h2>2. Première lecture</h2>
        <p>Stylos posés&nbsp;: les élèves écoutent le texte en entier.</p>
        <ReadingPlayer src={readingAudio(dictation.id)} label="Lire toute la dictée" />
      </Card>

      <Card className={styles.stack}>
        <h2>3. La dictée</h2>
        <SegmentPlayer dictationId={dictation.id} count={dictation.segmentCount} />
      </Card>

      <Card className={styles.stack}>
        <h2>4. La relecture</h2>
        <p>Laissez quelques minutes aux élèves, puis donnez-leur ces pistes&nbsp;:</p>
        <ul className={styles.instructions}>
          {dictation.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
        <ReadingPlayer src={readingAudio(dictation.id)} label="Relire toute la dictée" />
      </Card>

      <Card className={styles.stack}>
        <h2>5. La correction</h2>
        {revealed ? (
          <>
            <CorrectionText correction={dictation.correction} large />
            <h3>Explication des pièges</h3>
            <Traps notes={dictation.correction.notes} />
          </>
        ) : (
          <p>
            Le texte reste caché tant que vous ne l’affichez pas. Chaque élève peut ensuite compter
            ses fautes sur son téléphone&nbsp;: <em>Dictées</em>, puis{' '}
            <em>J’ai déjà écrit cette dictée en classe</em>.
          </p>
        )}
        <div>
          <Button onClick={() => setRevealed((shown) => !shown)}>
            {revealed ? 'Cacher la correction' : 'Afficher la correction'}
          </Button>
        </div>
      </Card>

      <Results dictation={dictation} />
    </>
  )
}

function Results({ dictation }: { dictation: AdminDictationDetail }) {
  const { results, hardestWords } = dictation
  return (
    <Card className={styles.stack}>
      <h2>Résultats des élèves</h2>
      {results.length === 0 ? (
        <p>Aucun élève n’a encore terminé cette dictée.</p>
      ) : (
        <>
          {hardestWords.length > 0 && (
            <p>
              Mots les plus manqués&nbsp;:{' '}
              <strong>
                {hardestWords.map(({ word, students }) => `${word} (${students})`).join(', ')}
              </strong>
            </p>
          )}
          <ul className={styles.results}>
            {results.map((result) => (
              <li key={result.studentId}>
                <Avatar avatar={result.avatar} size="small" decorative />
                <div className={styles.about}>
                  <p className={styles.pseudo}>
                    {result.pseudo} <Stars count={result.bestStars} />
                  </p>
                  <p>
                    Dernier essai&nbsp;: {result.lastErrors} faute{result.lastErrors > 1 ? 's' : ''}
                    , le {formatDateTime(result.lastFinishedAt)}. Record&nbsp;: {result.bestErrors}.
                    Essais&nbsp;: {result.runs}.
                  </p>
                  {result.missedWords.length > 0 && (
                    <p>Mots manqués&nbsp;: {result.missedWords.join(', ')}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}
