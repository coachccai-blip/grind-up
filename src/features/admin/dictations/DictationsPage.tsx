import { byChapter } from '../../../../shared/rules/dictations'
import { errorMessage } from '../../../lib/api'
import { ButtonLink } from '../../../ui/Button'
import { Card } from '../../../ui/Card'
import { Chip } from '../../../ui/Chip'
import { Emoji } from '../../../ui/Emoji'
import { Notice } from '../../../ui/Notice'
import { difficultyLabel, formatXp } from '../../quests/QuestChips'
import styles from './dictations.module.css'
import { useAdminDictations } from './dictations-api'

/** Les dictées, à lancer en classe ; les élèves les ont déjà toutes dans leur espace. */
export function AdminDictationsPage() {
  const query = useAdminDictations()
  return (
    <>
      <h1>Dictées</h1>
      <p>
        Vingt dictées lues à voix haute&nbsp;: un parcours de difficulté croissante, puis dix
        brevets blancs. Lancez-en une devant la classe, puis affichez la correction. Vos élèves les
        retrouvent toutes dans leur espace, à refaire autant de fois qu’ils le veulent&nbsp;: vous
        n’avez rien à assigner.
      </p>
      {query.isPending && <p>Chargement des dictées…</p>}
      {query.isError && <Notice tone="error">{errorMessage(query.error)}</Notice>}
      {query.data &&
        byChapter(query.data.dictations).map((chapter) => (
          <section key={chapter.first} className={styles.list} aria-label={chapter.title}>
            <h2>
              <Emoji symbol={chapter.emoji} /> {chapter.title}
            </h2>
            <ol className={styles.list}>
              {chapter.dictations.map((dictation) => (
                <Card as="li" key={dictation.id} className={styles.row}>
                  <Emoji symbol={dictation.emoji} className={styles.emoji} />
                  <div className={styles.about}>
                    <h3>
                      {dictation.number}. {dictation.title}
                    </h3>
                    <p>{dictation.teaser}</p>
                    <div className={styles.tags}>
                      <Chip>{difficultyLabel(dictation.difficulty)}</Chip>
                      <Chip>{dictation.wordCount} mots</Chip>
                      <Chip>{formatXp(dictation.rewardXp)}</Chip>
                      <Chip tone={dictation.completedBy > 0 ? 'success' : 'neutral'}>
                        Terminée par {dictation.completedBy} sur {query.data.studentCount}
                      </Chip>
                    </div>
                  </div>
                  <ButtonLink
                    to={`/admin/dictees/${dictation.id}`}
                    aria-label={`Ouvrir la dictée\u00A0: ${dictation.title}`}
                  >
                    Ouvrir
                  </ButtonLink>
                </Card>
              ))}
            </ol>
          </section>
        ))}
    </>
  )
}
