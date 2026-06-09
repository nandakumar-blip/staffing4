import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'For Employers',
  description:
    'Partner with ProTalent to find pre-vetted, exceptional candidates for permanent, temporary, and contract roles across any function.',
};

const services = [
  {
    title: 'Permanent Placement',
    description:
      'Full-cycle recruiting for direct-hire roles — from sourcing and screening to offer management and onboarding support. Guaranteed replacements for 90 days.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    color: '#3b82f6',
  },
  {
    title: 'Temporary Staffing',
    description:
      'Flexible, on-demand workforce solutions for seasonal peaks, project surges, and short-term coverage. Pre-screened professionals ready to start in days.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    color: '#10b981',
  },
  {
    title: 'Contract Staffing',
    description:
      'Specialist contractors for long-term projects. We handle payroll, compliance, and benefits — you focus on the work. Scales with your project roadmap.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    color: '#f59e0b',
  },
  {
    title: 'Executive Search',
    description:
      'Confidential, research-driven C-suite and VP-level searches. We engage passive leaders who aren\'t on the open market, with a rigorous vetting process.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    color: '#8b5cf6',
  },
];

const benefits = [
  { label: 'Average time-to-fill', value: '12 days', icon: '⚡' },
  { label: 'Interview-to-offer rate', value: '87%', icon: '🎯' },
  { label: '1-year retention rate', value: '94%', icon: '🔒' },
  { label: 'Candidate NPS score', value: '4.9/5', icon: '⭐' },
];

const clients = [
  'TechCorp', 'FinanceFirst', 'StartupHub', 'CloudSolutions',
  'MedCenter', 'BrandForward', 'InvestGroup', 'SecureNet',
];

export default function EmployersPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.eyebrow}>For Employers</p>
          <h1 className={styles.title}>
            Build Your Dream Team <br />
            <span className={styles.accent}>Without the Hassle</span>
          </h1>
          <p className={styles.subtitle}>
            Stop wasting time on resumes that don&apos;t match. ProTalent delivers pre-vetted, culture-fit candidates so you can focus on interviewing the best — not sorting through the rest.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/contact" className={styles.ctaPrimary}>
              Request Talent Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <Link href="/contact" className={styles.ctaSecondary}>
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className={styles.metricsSection}>
        <div className="container">
          <div className={styles.metricsGrid}>
            {benefits.map((b) => (
              <div key={b.label} className={styles.metricCard}>
                <span className={styles.metricIcon}>{b.icon}</span>
                <p className={styles.metricValue}>{b.value}</p>
                <p className={styles.metricLabel}>{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={styles.servicesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>What We Offer</p>
            <h2 className={styles.sectionTitle}>Staffing Solutions for Every Need</h2>
            <p className={styles.sectionSubtitle}>
              From fast contract placements to confidential executive searches — we have a tailored solution for your unique hiring challenge.
            </p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service, i) => (
              <div key={service.title} className={styles.serviceCard} style={{ animationDelay: `${i * 100}ms` }}>
                <div className={styles.serviceIconWrap} style={{ background: `${service.color}18`, color: service.color }}>
                  {service.icon}
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
                <Link href="/contact" className={styles.serviceLink}>
                  Learn More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section className={styles.valueSection}>
        <div className="container">
          <div className={styles.valueGrid}>
            <div className={styles.valueContent}>
              <p className={styles.sectionEyebrow}>Why ProTalent</p>
              <h2 className={styles.valueTitleLg}>We Do the Hard Work So You Don&apos;t Have To</h2>
              <div className={styles.valueList}>
                {[
                  { title: 'Deep Domain Expertise', desc: 'Sector-specialist recruiters who speak your language and understand your technical requirements.' },
                  { title: 'Rigorous 5-Stage Vetting', desc: 'Skills assessments, cultural fit interviews, reference checks, and background screening — before you see a CV.' },
                  { title: 'Money-Back Guarantee', desc: 'If a placed candidate leaves within 90 days, we find a replacement at no additional fee.' },
                  { title: 'Dedicated Account Team', desc: 'A single point of contact who knows your company, culture, and hiring priorities.' },
                ].map((item) => (
                  <div key={item.title} className={styles.valueItem}>
                    <div className={styles.valueCheck}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.valueVisual}>
              <div className={styles.valueCard}>
                <div className={styles.valueCardTop}>
                  <p className={styles.valueCardLabel}>Avg. Time to First Interview</p>
                  <p className={styles.valueCardBig}>5 days</p>
                </div>
                <div className={styles.valueBar}><div className={styles.valueBarFill} style={{ width: '85%' }} /></div>
                <p className={styles.valueBarLabel}>85% faster than industry average</p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueCardTop}>
                  <p className={styles.valueCardLabel}>Placement Success Rate</p>
                  <p className={styles.valueCardBig}>98%</p>
                </div>
                <div className={styles.valueBar}><div className={styles.valueBarFill} style={{ width: '98%', background: '#10b981' }} /></div>
                <p className={styles.valueBarLabel}>vs. 72% industry average</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section id="clients" className={styles.clientsSection}>
        <div className="container">
          <p className={styles.clientsLabel}>Trusted by teams at</p>
          <div className={styles.clientsGrid}>
            {clients.map((client) => (
              <div key={client} className={styles.clientLogo}>
                <span className={styles.clientInitial}>{client[0]}</span>
                <span className={styles.clientName}>{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaBg} aria-hidden="true" />
            <h2>Ready to Build Your A-Team?</h2>
            <p>Tell us your hiring needs and we&apos;ll have qualified candidates in your inbox within 48 hours.</p>
            <Link href="/contact" className={styles.ctaBoxBtn}>
              Request Talent
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
