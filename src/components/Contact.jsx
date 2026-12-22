import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${PROFILE.email}`;

export default function Contact({ showToast, onGithubClick }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', text: '', mailtoUrl: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      const input = document.createElement('input');
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      showToast(`Copied: ${value}`);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const sendViaFormSubmit = async ({ name, email, subject, message }) => {
    const response = await fetch(FORMSUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        _subject: `[Portfolio] ${subject}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: email,
      }),
    });

    const data = await response.json().catch(() => ({}));
    const ok = response.ok && (data.success === true || data.success === 'true');
    if (!ok) {
      throw new Error(data.message || 'Unable to deliver email right now.');
    }
    return data;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '', mailtoUrl: '' });

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({ type: 'error', text: 'Please fill out all fields before sending.', mailtoUrl: '' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.', mailtoUrl: '' });
      return;
    }

    const fallbackMailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    setSubmitting(true);
    try {
      // 1) Try local Node.js/Express backend first (uses Gmail SMTP if .env is configured)
      let emailedByBackend = false;
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok && data.emailed === true) {
          emailedByBackend = true;
          setStatus({
            type: 'success',
            text: `Message sent successfully to ${PROFILE.email}!`,
            mailtoUrl: '',
          });
          showToast('Message sent to your Gmail!');
          setForm(INITIAL_FORM);
        }
      } catch {
        // Backend offline (e.g., static Vercel deployment) — fall through to FormSubmit
      }

      // 2) Zero-config fallback: send straight to shalemmarapakula96@gmail.com via FormSubmit
      if (!emailedByBackend) {
        const fsData = await sendViaFormSubmit({ name, email, subject, message });
        const needsActivation = /activat/i.test(fsData.message || '');
        setStatus({
          type: 'success',
          text: needsActivation
            ? `Almost done! Open ${PROFILE.email} and click "Activate Form" once — after that, every message goes straight to your inbox.`
            : `Message sent to ${PROFILE.email}!`,
          mailtoUrl: '',
        });
        showToast(needsActivation ? 'Check Gmail to activate once!' : 'Message sent to your Gmail!');
        setForm(INITIAL_FORM);
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send automatically right now. Send directly via your email app:',
        mailtoUrl: fallbackMailto,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-intro reveal">
            <div className="section-eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>LET’S CONNECT</span>
            </div>
            <p className="contact-lead">
              I’m always interested in learning, collaborating, and exploring new opportunities as a Full Stack Developer. Feel free to connect with me!
            </p>
          </div>

          <div className="contact-info reveal reveal-delay-1">
            <div className="contact-row">
              <span className="contact-icon icon-purple" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </span>
              <a href={`mailto:${PROFILE.email}`} className="contact-link">
                {PROFILE.email}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(PROFILE.email)}
                aria-label="Copy email address"
                title="Copy email"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
            </div>

            <div className="contact-row">
              <span className="contact-icon icon-cyan" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <a href={`tel:${PROFILE.phoneHref}`} className="contact-link">
                {PROFILE.phone}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(PROFILE.phoneHref)}
                aria-label="Copy phone number"
                title="Copy phone"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
            </div>

            <div className="contact-row">
              <span className="contact-icon icon-blue" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
              </span>
              <span className="contact-text">{PROFILE.locationFull}</span>
            </div>

            <div className="contact-row">
              <span className="contact-icon icon-white" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.13-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </span>
              <a
                href={PROFILE.githubUrl || '#contact'}
                target={PROFILE.githubUrl ? '_blank' : undefined}
                rel={PROFILE.githubUrl ? 'noopener noreferrer' : undefined}
                onClick={onGithubClick}
                className="contact-link"
              >
                GitHub
              </a>
            </div>

            <div className="contact-row">
              <span className="contact-icon icon-linkedin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                </svg>
              </span>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="contact-link">
                LinkedIn
              </a>
            </div>
          </div>

          <form className="contact-form reveal reveal-delay-2" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="senderName" className="sr-only">Name</label>
                <input
                  type="text"
                  id="senderName"
                  name="name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="senderEmail" className="sr-only">Email</label>
                <input
                  type="email"
                  id="senderEmail"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="senderSubject" className="sr-only">Subject</label>
              <input
                type="text"
                id="senderSubject"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="senderMessage" className="sr-only">Message</label>
              <textarea
                id="senderMessage"
                name="message"
                rows="4"
                placeholder="Message"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-footer">
              <div className={`form-status ${status.type}`} role="status" aria-live="polite">
                <span>{status.text}</span>
                {status.mailtoUrl && (
                  <a href={status.mailtoUrl} className="mailto-fallback">
                    Open Email App →
                  </a>
                )}
              </div>
              <button type="submit" className="btn btn-primary btn-send" disabled={submitting}>
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 2 11 13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
