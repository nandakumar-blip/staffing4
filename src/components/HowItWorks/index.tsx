'use client';

import { useState } from 'react';
import styles from './HowItWorks.module.scss';

const employerSteps = [
  {
    number: '01',
    title: 'Tell Us What You Need',
    description: 'Share your requirements — role, skills, culture, timeline, and compensation. The more detail, the better the match.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'We Source & Screen',
    description: 'Our team taps into our 50,000+ candidate network, runs multi-stage screening, and delivers only the top 3–5 pre-vetted candidates.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Interview & Hire',
    description: 'You interview only the best fits. We coordinate scheduling, provide candidate briefings, and support offer negotiation through to close.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

const candidateSteps = [
  {
    number: '01',
    title: 'Share Your Profile',
    description: 'Upload your resume and tell us about your goals, desired role, location preferences, and salary expectations. It takes 5 minutes.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Get Matched',
    description: 'A dedicated recruiter reviews your profile and connects you with companies whose needs align with your experience and ambitions.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Land Your Role',
    description: 'We prep you for every interview, negotiate your offer, and stay with you through onboarding to make sure the transition is seamless.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState<'employer' | 'candidate'>('employer');
  const steps = activeTab === 'employer' ? employerSteps : candidateSteps;

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>How It Works</p>
          <h2 className={styles.title}>A Simple, Proven Process</h2>
          <p className={styles.subtitle}>
            Whether you&apos;re hiring or job-seeking, our process is designed to get you to the right outcome — fast.
          </p>

          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${activeTab === 'employer' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('employer')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              For Employers
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'candidate' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('candidate')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              For Job Seekers
            </button>
          </div>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={step.number} className={styles.step} style={{ animationDelay: `${i * 120}ms` }}>
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepIcon}>{step.icon}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.description}</p>
              {i < steps.length - 1 && <div className={styles.connector} aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
