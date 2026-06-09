import Link from 'next/link';
import { Job } from '@/types';
import styles from './JobCard.module.scss';

interface JobCardProps {
  job: Job;
  animationDelay?: number;
}

export default function JobCard({ job, animationDelay = 0 }: JobCardProps) {
  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className={styles.header}>
        <span
          className={styles.categoryBadge}
          style={{ backgroundColor: `${job.categoryColor}18`, color: job.categoryColor }}
        >
          {job.category}
        </span>
        <span
          className={`${styles.typePill} ${styles[`type${job.type.replace('-', '')}`]}`}
        >
          {job.type}
        </span>
      </div>

      <div className={styles.body}>
        <div className={styles.companyAvatar} style={{ backgroundColor: `${job.categoryColor}20` }}>
          <span style={{ color: job.categoryColor }}>{job.company[0]}</span>
        </div>

        <div className={styles.info}>
          <h3 className={styles.title}>{job.title}</h3>
          <p className={styles.company}>{job.company}</p>
        </div>
      </div>

      <p className={styles.description}>{job.description}</p>

      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {job.location}
        </span>
        <span className={styles.metaItem}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
          {job.salary}
        </span>
      </div>

      <div className={styles.footer}>
        <span className={styles.posted}>{job.posted}</span>
        <Link href={`/job-seekers#apply-${job.id}`} className={styles.applyBtn}>
          Apply Now
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
