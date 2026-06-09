import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the ProTalent team. Whether you\'re looking to hire or find your next role, we respond within 1 business day.',
};

const officeInfo = [
  {
    city: 'New York (HQ)',
    address: '350 Fifth Avenue, Suite 4200',
    addressLine2: 'New York, NY 10118',
    phone: '+1 (212) 555-0100',
    email: 'newyork@protalent.com',
  },
  {
    city: 'San Francisco',
    address: '101 Second Street, 12th Floor',
    addressLine2: 'San Francisco, CA 94105',
    phone: '+1 (415) 555-0200',
    email: 'sf@protalent.com',
  },
  {
    city: 'Austin',
    address: '515 Congress Avenue, Suite 1900',
    addressLine2: 'Austin, TX 78701',
    phone: '+1 (512) 555-0300',
    email: 'austin@protalent.com',
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.eyebrow}>Get in Touch</p>
          <h1 className={styles.title}>
            Let&apos;s Start a <span className={styles.accent}>Conversation</span>
          </h1>
          <p className={styles.subtitle}>
            Whether you need to hire a team of ten or land your dream role, we respond to every inquiry within one business day.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
            {/* Form */}
            <div className={styles.formSide}>
              <h2 className={styles.formTitle}>Send Us a Message</h2>
              <p className={styles.formSubtitle}>Fill in the details below and a dedicated specialist will be in touch shortly.</p>
              <ContactForm />
            </div>

            {/* Info Side */}
            <aside className={styles.infoSide}>
              <div className={styles.infoCard}>
                <h3>Response Time</h3>
                <div className={styles.responseTime}>
                  <div className={styles.responseItem}>
                    <div className={styles.responseIcon} style={{ background: 'rgba(59, 130, 246, 0.12)', color: 'var(--color-blue)' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div>
                      <p className={styles.responseLabel}>General Inquiries</p>
                      <p className={styles.responseValue}>Within 1 business day</p>
                    </div>
                  </div>
                  <div className={styles.responseItem}>
                    <div className={styles.responseIcon} style={{ background: 'rgba(245, 158, 11, 0.12)', color: 'var(--color-amber)' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </div>
                    <div>
                      <p className={styles.responseLabel}>Urgent Hiring Needs</p>
                      <p className={styles.responseValue}>Same business day</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.officesCard}>
                <h3>Our Offices</h3>
                <div className={styles.officesList}>
                  {officeInfo.map((office) => (
                    <div key={office.city} className={styles.officeItem}>
                      <div className={styles.officeDot} />
                      <div>
                        <p className={styles.officeCity}>{office.city}</p>
                        <p className={styles.officeAddress}>{office.address}</p>
                        <p className={styles.officeAddress}>{office.addressLine2}</p>
                        <div className={styles.officeContacts}>
                          <a href={`tel:${office.phone.replace(/\D/g, '')}`} className={styles.officeContact}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1 19.79 19.79 0 0 1 1.61 4.5 2 2 0 0 1 3.59 2.34h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.62 16.92z" />
                            </svg>
                            {office.phone}
                          </a>
                          <a href={`mailto:${office.email}`} className={styles.officeContact}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                              <polyline points="22,6 12,13 2,6" />
                            </svg>
                            {office.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className={styles.mapPlaceholder} aria-label="Office location map">
                <div className={styles.mapOverlay}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <p>New York, NY — HQ</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
