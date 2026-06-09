import type { Metadata } from 'next';
import { team, timeline } from '@/data/team';
import { testimonials } from '@/data/testimonials';
import TeamCard from '@/components/TeamCard';
import TestimonialCard from '@/components/TestimonialCard';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'About ProTalent',
  description:
    'Learn about ProTalent\'s mission to make hiring human — and meet the team that\'s placed 5,000+ professionals across North America since 2009.',
};

const awards = [
  { year: '2024', title: 'Best Staffing Agency', org: 'HR Tech Awards' },
  { year: '2023', title: 'Top 50 Recruiting Firms', org: 'Forbes' },
  { year: '2022', title: 'Great Place to Work', org: 'Glassdoor' },
  { year: '2021', title: 'Innovation in Recruitment', org: 'Staffing Industry Analysts' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.eyebrow}>Our Story</p>
          <h1 className={styles.title}>
            Making Hiring <br />
            <span className={styles.accent}>Human Again</span>
          </h1>
          <p className={styles.subtitle}>
            We believe every career decision matters — to the individual, the team, and the company. ProTalent was built to make those connections with intention, care, and deep expertise.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={styles.missionSection}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h2>Our Mission</h2>
              <p>
                To connect exceptional professionals with companies where they can do their best work — creating lasting value for individuals, organizations, and communities.
              </p>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon} style={{ background: 'rgba(245, 158, 11, 0.12)', color: 'var(--color-amber)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h2>Our Vision</h2>
              <p>
                A world where every professional finds work that aligns with their values and potential — and every company builds teams that drive extraordinary outcomes.
              </p>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon} style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h2>Our Values</h2>
              <p>
                Integrity first, always. We only represent opportunities we believe in and candidates we believe can succeed. We measure ourselves by long-term outcomes, not placements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className={styles.teamSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>The Team</p>
            <h2 className={styles.sectionTitle}>People Who Put People First</h2>
            <p className={styles.sectionSubtitle}>
              Our recruiters are industry veterans who have worked in the fields they hire for — they understand what &ldquo;exceptional&rdquo; looks like from the inside.
            </p>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, i) => (
              <TeamCard key={member.id} member={member} animationDelay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className={styles.timelineSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>15 Years & Counting</p>
            <h2 className={styles.sectionTitle}>Our Journey</h2>
          </div>
          <div className={styles.timeline}>
            {timeline.map((event, i) => (
              <div key={event.year} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.timelineLeft : styles.timelineRight}`} style={{ animationDelay: `${i * 120}ms` }}>
                <div className={styles.timelineCard}>
                  <span className={styles.timelineYear}>{event.year}</span>
                  <h3 className={styles.timelineTitle}>{event.title}</h3>
                  <p className={styles.timelineDesc}>{event.description}</p>
                </div>
                <div className={styles.timelineDot} />
              </div>
            ))}
            <div className={styles.timelineLine} />
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className={styles.awardsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Recognition</p>
            <h2 className={styles.sectionTitle}>Awards & Accolades</h2>
          </div>
          <div className={styles.awardsGrid}>
            {awards.map((award) => (
              <div key={award.title} className={styles.awardCard}>
                <div className={styles.awardIcon}>🏆</div>
                <div>
                  <h3 className={styles.awardTitle}>{award.title}</h3>
                  <p className={styles.awardMeta}>{award.org} · {award.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonialsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Voices</p>
            <h2 className={styles.sectionTitle}>What Our Community Says</h2>
          </div>
          <div className={styles.testimonialsGrid}>
            {testimonials.slice(3).map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} animationDelay={i * 100} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
