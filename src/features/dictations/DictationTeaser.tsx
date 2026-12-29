import { ButtonLink } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Emoji } from '../../ui/Emoji'
import { useDictations } from './dictations-api'
import styles from './DictationPage.module.css'

/** Sur le tableau de bord : la prochaine dictée du parcours, ou l'invitation à battre ses records. */
export function DictationTeaser() {
  const dictations = useDictations().data?.dictations
  if (!dictations) return null
  const next = dictations.find((dictation) => dictation.runs === 0)
  return (
    <Card className={styles.stack}>
      <h2>
        <Emoji symbol={next?.emoji ?? '🎧'} /> {next ? 'Prochaine dictée' : 'Dictées'}
      </h2>
      <p>
        {next
          ? `${next.title}. ${next.teaser}`
          : 'Tu as terminé le parcours. Refais une dictée pour battre ton record.'}
      </p>
      <div>
        <ButtonLink to={next ? `/dictees/${next.id}` : '/dictees'}>
          {next ? 'Commencer la dictée' : 'Voir mes dictées'}
        </ButtonLink>
      </div>
    </Card>
  )
}
