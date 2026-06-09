'use client';

import { useState } from 'react';
import styles from './ContactForm.module.scss';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    roleType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className={styles.success}>
        <div className={styles.successIcon}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3>Message Sent!</h3>
        <p>
          Thank you for reaching out. A member of our team will be in touch within 1 business day.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', company: '', roleType: '', message: '' }); }}
          className={styles.newMsgBtn}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name">Full Name *</label>
          <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Jane Smith" />
        </div>
        <div className={styles.field}>
          <label htmlFor="email">Email Address *</label>
          <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="jane@company.com" />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="phone">Phone Number</label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
        </div>
        <div className={styles.field}>
          <label htmlFor="company">Company / Organization</label>
          <input id="company" name="company" type="text" value={form.company} onChange={handleChange} placeholder="Acme Corp" />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="roleType">I am… *</label>
        <div className={styles.selectWrap}>
          <select id="roleType" name="roleType" required value={form.roleType} onChange={handleChange}>
            <option value="">Select your intent</option>
            <option value="hiring">Looking to hire talent</option>
            <option value="job-seeking">Looking for a job</option>
            <option value="partnership">Interested in partnership</option>
            <option value="other">Other</option>
          </select>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message *</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your needs, timeline, and any relevant details…"
        />
      </div>

      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading ? (
          <>
            <span className={styles.spinner} />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
