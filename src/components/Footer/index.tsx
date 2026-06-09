import Link from 'next/link';
import styles from './Footer.module.scss';

const footerLinks = {
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/about#team', label: 'Our Team' },
    { href: '/about#timeline', label: 'Our Story' },
    { href: '/contact', label: 'Contact' },
  ],
  employers: [
    { href: '/employers', label: 'Hire Talent' },
    { href: '/employers#services', label: 'Our Services' },
    { href: '/contact', label: 'Request Talent' },
    { href: '/employers#clients', label: 'Client Stories' },
  ],
  jobSeekers: [
    { href: '/job-seekers', label: 'Find Jobs' },
    { href: '/job-seekers#search', label: 'Job Search' },
    { href: '/job-seekers#benefits', label: 'Why ProTalent' },
    { href: '/contact', label: 'Get Started' },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="8" fill="#3b82f6" />
              <path d="M7 21L14 7L21 21" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 16H18.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span>ProTalent</span>
          </Link>
          <p className={styles.tagline}>
            Connecting exceptional talent with forward-thinking companies since 2009.
          </p>
          <div className={styles.socials}>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter/X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.links}>
          <div className={styles.linkCol}>
            <h4>Company</h4>
            <ul>
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.linkCol}>
            <h4>For Employers</h4>
            <ul>
              {footerLinks.employers.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.linkCol}>
            <h4>For Job Seekers</h4>
            <ul>
              {footerLinks.jobSeekers.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>© {new Date().getFullYear()} ProTalent. All rights reserved.</p>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
