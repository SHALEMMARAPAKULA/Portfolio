import React from 'react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData.js';

function CertBadge({ type }) {
  if (type === 'html') {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 2l1.64 18.2L12 22l7.36-1.8L21 2H3z" fill="#E34F26" />
        <path d="M12 3.6v16.8l5.95-1.46L19.35 3.6H12z" fill="#EF652A" />
        <text x="12" y="15.5" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="9.5" fill="#fff">
          5
        </text>
      </svg>
    );
  }
  if (type === 'internship') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" fill="rgba(250, 204, 21, 0.22)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(167, 139, 250, 0.22)" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="edu-cert-grid">
          <div className="edu-col reveal">
            <div className="section-header compact">
              <div className="section-eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>EDUCATION</span>
              </div>
              <p className="section-subtitle">My academic journey.</p>
            </div>

            <div className="timeline">
              {EDUCATION.map((edu) => (
                <article key={edu.degree} className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-content glass-card">
                    <h3>{edu.degree}</h3>
                    <p>
                      {edu.branch} <span className="sep">|</span> {edu.date}{' '}
                      <span className="sep">|</span>{' '}
                      <strong className="score">{edu.score}</strong>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="edu-cert-divider" aria-hidden="true" />

          <div className="cert-col reveal reveal-delay-1">
            <div className="section-header compact">
              <div className="section-eyebrow">
                <span className="eyebrow-bar eyebrow-blue" aria-hidden="true" />
                <span>CERTIFICATIONS</span>
              </div>
              <p className="section-subtitle">My achievements &amp; focus.</p>
            </div>

            <div className="certs-grid">
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.key} className="glass-card cert-card">
                  <div className="cert-badge" aria-hidden="true">
                    <CertBadge type={cert.key} />
                  </div>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
