import type { Metadata } from 'next';
import JobFilter from '@/components/JobFilter';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Find Your Next Role',
  description:
    'Browse 400+ vetted job opportunities across technology, finance, healthcare, and more. ProTalent supports you from first application to day one on the job.',
};

const benefits = [
  {
    title: 'Zero Fees, Ever',
    description:
      'Our placement services are completely free for candidates. We\'re compensated by the hiring company — your success is our success.',
    icon: '💸',
  },
  {
    title: 'Dedicated Recruiter',
    description:
      'You get a real human who understands your goals, advocates for your salary, and keeps you informed every step of the way.',
    icon: '🤝',
  },
  {
    title: 'Interview Coaching',
    description:
      'We prep you with company-specific research, mock interviews, and negotiation tactics so you show up confident and close the offer.',
    icon: '🎯',
  },
  {
    title: 'Exclusive Opportunities',
    description:
      'Many of our roles are never publicly posted. Our employer relationships give you access to positions others simply can\'t find.',
    icon: '🔑',
  },
  {
    title: 'Career Strategy',
    description:
      'Whether you\'re looking to pivot industries, climb the ladder, or find better work-life balance — we help you map the path.',
    icon: '🗺️',
  },
  {
    title: '30-Day Check-In',
    description:
      'We follow up after you start to make sure everything is going well. Your long-term success matters more than the placement.',
    icon: '📞',
  },
];

export default function JobSeekersPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.eyebrow}>For Job Seekers</p>
          <h1 className={styles.title}>
            Your Career Deserves <br />
            <span className={styles.accent}>the Best Match</span>
          </h1>
          <p className={styles.subtitle}>
            Don&apos;t settle. ProTalent connects driven professionals with roles that genuinely fit — the right company, the right compensation, the right culture.
          </p>
          <div className={styles.heroBadges}>
            <span className={styles.badge}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
              Free for job seekers
            </span>
            <span className={styles.badge}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
              400+ open roles
            </span>
            <span className={styles.badge}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
              Avg. placement in 12 days
            </span>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className={styles.benefitsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Why ProTalent</p>
            <h2 className={styles.sectionTitle}>Everything You Need to Land the Role</h2>
          </div>
          <div className={styles.benefitsGrid}>
            {benefits.map((b, i) => (
              <div key={b.title} className={styles.benefitCard} style={{ animationDelay: `${i * 80}ms` }}>
                <span className={styles.benefitIcon}>{b.icon}</span>
                <h3 className={styles.benefitTitle}>{b.title}</h3>
                <p className={styles.benefitDesc}>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Search */}
      <section className={styles.jobsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Open Roles</p>
            <h2 className={styles.sectionTitle}>Find Your Next Opportunity</h2>
            <p className={styles.sectionSubtitle}>
              Filter by category, type, and location to find the role that fits your life.
            </p>
          </div>
          <JobFilter />
        </div>
      </section>
    </>
  );
}
