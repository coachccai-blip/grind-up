import { Link } from 'react-router'
import { byChapter, MAX_STARS, rankFor } from '../../../shared/rules/dictations'
import type { StudentDictationSummary } from '../../../shared/schemas/dictations'
import { errorMessage } from '../../lib/api'
import { Card } from '../../ui/Card'
import { Chip } from '../../ui/Chip'
import { classes } from '../../ui/classes'
import { Emoji } from '../../ui/Emoji'
import { Notice } from '../../ui/Notice'
import { difficultyLabel, formatXp } from '../quests/QuestChips'
import { useDictations } from './dictations-api'
import { Stars } from './Stars'
import styles from './DictationsPage.module.css'

/** Le parcours des dictées : dix étapes puis l'arène des boss, des étoiles, un rang, et le carnet des mots à revoir. */
export function DictationsPage() {
  const query = useDictations()
  if (query.isPending) return <p>Chargement des dictées…</p>
  if (!query.data) return <Notice tone="error">{errorMessage(query.error)}</Notice>

  const { dictations, wordsToReview } = query.data
  const stars = dictations.reduce((sum, dictation) => sum + dictation.bestStars, 0)
  const { current, next } = rankFor(stars)
  const upcoming = dictations.find((dictation) => dictation.runs === 0)
  const missing = next ? next.stars - stars : 0

  return (
    <>
      <h1>Dictées</h1>
      <Card className={styles.rank}>
        <Emoji symbol={current.emoji} className={styles.rankEmoji} />
        <div className={styles.rankText}>
          <h2>{current.label}</h2>
          <p>
            {stars} étoile{stars > 1 ? 's' : ''} sur {dictations.length * MAX_STARS}
          </p>
          <div className={styles.bar} aria-hidden="true">
            <div style={{ width: `${(stars / (dictations.length * MAX_STARS)) * 100}%` }} />
          </div>
          <p>
            {next
              ? `Encore ${missing} étoile${missing > 1 ? 's' : ''} pour devenir «\u00A0${next.label}\u00A0».`
              : 'Tu as décroché toutes les étoiles. Chapeau\u00A0!'}
          </p>
        </div>
      </Card>

      <p>
        Écoute, écris sur ta feuille, puis corrige-toi. Chaque dictée terminée rapporte de l’XP et
        jusqu’à trois étoiles&nbsp;; tu peux la refaire autant de fois que tu veux pour battre ton
        record.
      </p>

      {byChapter(dictations).map((chapter) => (
        <section key={chapter.first} className={styles.chapter} aria-label={chapter.title}>
          <h2>
            <Emoji symbol={chapter.emoji} /> {chapter.title}
          </h2>
          <p>{chapter.hint}</p>
          <ol className={styles.path} start={chapter.first} aria-label={chapter.title}>
            {chapter.dictations.map((dictation) => (
              <Stage
                key={dictation.id}
                dictation={dictation}
                isNext={dictation.id === upcoming?.id}
              />
            ))}
          </ol>
        </section>
      ))}

      {wordsToReview.length > 0 && (
        <Card className={styles.words}>
          <h2>
            <Emoji symbol="📒" /> Mon carnet de mots
          </h2>
          <p>
            Les mots manqués à ta dernière correction. Recopie-les, puis refais la dictée&nbsp;: un
            mot réussi quitte le carnet.
          </p>
          <ul>
            {wordsToReview.map(({ word, dictationId }) => (
              <li key={`${dictationId}-${word}`}>{word}</li>
            ))}
          </ul>
        </Card>
      )}
    </>
  )
}

function Stage({ dictation, isNext }: { dictation: StudentDictationSummary; isNext: boolean }) {
  const done = dictation.runs > 0
  return (
    <li className={classes(styles.stage, done && styles.done)}>
      <Link to={`/dictees/${dictation.id}`} className={classes(styles.card, isNext && styles.next)}>
        <Emoji symbol={dictation.emoji} className={styles.medal} />
        <span className={styles.body}>
          <span className={styles.title}>
            {dictation.number}. {dictation.title}
          </span>
          <span className={styles.teaser}>{dictation.teaser}</span>
          <span className={styles.meta}>
            {done ? (
              <>
                <Stars count={dictation.bestStars} />
                <span>
                  Record&nbsp;: {dictation.bestErrors} faute
                  {(dictation.bestErrors ?? 0) > 1 ? 's' : ''}
                </span>
              </>
            ) : (
              <>
                {isNext && <Chip tone="other">Prochaine étape</Chip>}
                <span>
                  {difficultyLabel(dictation.difficulty)} · {dictation.wordCount} mots ·{' '}
                  {formatXp(dictation.rewardXp)}
                </span>
              </>
            )}
          </span>
        </span>
      </Link>
    </li>
  )
}
