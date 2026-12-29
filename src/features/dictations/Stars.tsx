import { MAX_STARS } from '../../../shared/rules/dictations'
import { classes } from '../../ui/classes'
import styles from './Stars.module.css'

/** Les étoiles d'une dictée : gagnées en couleur, les autres en creux. */
export function Stars({ count, big = false }: { count: number; big?: boolean }) {
  return (
    <span
      className={classes(styles.stars, big && styles.big)}
      role="img"
      aria-label={`${count} étoile${count > 1 ? 's' : ''} sur ${MAX_STARS}`}
    >
      {Array.from({ length: MAX_STARS }, (_, index) => (
        <span
          key={index}
          className={classes(styles.star, index >= count && styles.empty)}
          style={{ animationDelay: `${index * 180}ms` }}
        >
          ⭐
        </span>
      ))}
    </span>
  )
}
