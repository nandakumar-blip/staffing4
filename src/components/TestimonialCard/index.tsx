import { Testimonial } from '@/types';
import styles from './TestimonialCard.module.scss';

interface Props {
  testimonial: Testimonial;
  animationDelay?: number;
}

export default function TestimonialCard({ testimonial, animationDelay = 0 }: Props) {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className={styles.stars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={i < testimonial.rating ? '#f59e0b' : 'none'}
            stroke="#f59e0b"
            strokeWidth="1.5"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      <blockquote className={styles.quote}>
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className={styles.author}>
        <div
          className={styles.avatar}
          style={{ background: testimonial.avatarColor }}
        >
          {testimonial.initials}
        </div>
        <div className={styles.authorInfo}>
          <p className={styles.name}>{testimonial.name}</p>
          <p className={styles.role}>
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
        <span
          className={`${styles.typeBadge} ${testimonial.type === 'employer' ? styles.employer : styles.candidate}`}
        >
          {testimonial.type === 'employer' ? 'Employer' : 'Placed Candidate'}
        </span>
      </div>
    </div>
  );
}
