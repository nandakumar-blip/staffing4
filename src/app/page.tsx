import type { Metadata } from 'next';
import Link from 'next/link';
import { jobs, jobCategories } from '@/data/jobs';
import { testimonials } from '@/data/testimonials';
import JobCard from '@/components/JobCard';
import TestimonialCard from '@/components/TestimonialCard';
import HowItWorks from '@/components/HowItWorks';
import NewsletterSignup from '@/components/NewsletterSignup';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'ProTalent | Leading Staffing & Recruitment Agency',
  description:
    'ProTalent connects top companies with exceptional professionals. Expert staffing for technology, finance, healthcare, marketing, and more.',
};

const stats = [
  { value: '5,000+', label: 'Placements Made' },
  { value: '200+', label: 'Clients Served' },
  { value: '15', label: 'Years of Excellence' },
  { value: '98%', label: 'Retention Rate' },
];

export default function HomePage() {
  const featuredJobs = jobs.filter((j) => j.featured).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
          <div className={styles.heroGrid} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              Trusted by 200+ Companies
            </p>
            <h1 className={styles.heroTitle}>
              Your Next Great Hire <br />
              <span className={styles.heroAccent}>Starts Here</span>
            </h1>
            <p className={styles.heroSubtitle}>
              ProTalent matches world-class professionals with forward-thinking companies. Whether you&apos;re building a team or building a career — we&apos;re in your corner.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/employers" className={styles.ctaPrimary}>
                Find Talent
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link href="/job-seekers" className={styles.ctaSecondary}>
                Find a Job
              </Link>
            </div>
            <div className={styles.heroMeta}>
              <div className={styles.heroMetaItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                No recruitment fees for job seekers
              </div>
              <div className={styles.heroMetaItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Average time-to-hire: 12 days
              </div>
            </div>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.heroCard}>
              <div className={styles.heroCardHeader}>
                <div className={styles.heroCardAvatar} style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>SC</div>
                <div>
                  <p className={styles.heroCardName}>Sarah C.</p>
                  <p className={styles.heroCardRole}>Senior Engineer → TechCorp</p>
                </div>
                <span className={styles.heroCardBadge}>Placed ✓</span>
              </div>
              <p className={styles.heroCardQuote}>&ldquo;ProTalent found me my dream role in 9 days.&rdquo;</p>
            </div>
            <div className={`${styles.heroCard} ${styles.heroCardOffset}`}>
              <div className={styles.heroCardHeader}>
                <div className={styles.heroCardAvatar} style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>MJ</div>
                <div>
                  <p className={styles.heroCardName}>Marcus J.</p>
                  <p className={styles.heroCardRole}>VP Eng · StartupHub</p>
                </div>
                <span className={styles.heroCardBadge} style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>Hiring</span>
              </div>
              <p className={styles.heroCardQuote}>&ldquo;Saved us 6 weeks of recruiting time.&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className={styles.statsBar}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statItem}>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categoriesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Explore Opportunities</p>
            <h2 className={styles.sectionTitle}>Browse by Category</h2>
            <p className={styles.sectionSubtitle}>
              We place talent across every major industry — from deep-tech engineering to healthcare leadership.
            </p>
          </div>
          <div className={styles.categoriesGrid}>
            {jobCategories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/job-seekers?category=${cat.name}`}
                className={styles.categoryCard}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className={styles.categoryIcon}>{cat.icon}</span>
                <h3 className={styles.categoryName}>{cat.name}</h3>
                <p className={styles.categoryCount}>{cat.count} open roles</p>
                <div className={styles.categoryArrow}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Featured Jobs */}
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Now Hiring</p>
            <h2 className={styles.sectionTitle}>Featured Opportunities</h2>
          </div>
          <div className={styles.featuredGrid}>
            {featuredJobs.map((job, i) => (
              <JobCard key={job.id} job={job} animationDelay={i * 100} />
            ))}
          </div>
          <div className={styles.viewAll}>
            <Link href="/job-seekers" className={styles.viewAllBtn}>
              View All Open Roles
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonialsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>What They Say</p>
            <h2 className={styles.sectionTitle}>Stories of Success</h2>
            <p className={styles.sectionSubtitle}>
              Hear directly from employers and candidates who&apos;ve experienced the ProTalent difference.
            </p>
          </div>
          <div className={styles.testimonialsGrid}>
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} animationDelay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSignup />
    </>
  );
}
