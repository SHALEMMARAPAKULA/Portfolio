import React from 'react';
import { HIGHLIGHTS, PROFILE } from '../data/portfolioData.js';

function HighlightIcon({ type }) {
  if (type === 'education') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    );
  }
  if (type === 'interest') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-media reveal">
            <div className="about-img-frame">
              <img
                src="/images/about-dev.jpg"
                alt="Illustration of a computer science developer coding on dual monitors at a neon purple desk setup"
              />
              <div className="frame-shine" aria-hidden="true" />
            </div>
          </div>

          <div className="about-copy reveal reveal-delay-1">
            <div className="section-eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>ABOUT ME</span>
            </div>
            <h2 className="section-heading">A little introduction about myself.</h2>
            <p>
              I’m a Computer Science Engineering student currently pursuing my B.Tech with a strong passion for Full Stack Web Development. I enjoy building responsive, user-friendly interfaces and reliable back-end APIs using HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MySQL.
            </p>
            <p>
              My goal is to solve real-world problems, continuously expand my technical knowledge, and contribute effectively in collaborative environments as a skilled Full Stack Developer.
            </p>

            <div className="about-meta-pills">
              <div className="meta-chip">
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{PROFILE.locationShort}</span>
              </div>
              <div className="meta-chip">
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>Languages: {PROFILE.languagesKnown.join(', ')}</span>
              </div>
            </div>
          </div>

          <div className="about-highlights reveal reveal-delay-2">
            {HIGHLIGHTS.map((item) => (
              <article key={item.key} className="glass-card highlight-card">
                <div className={`highlight-icon ${item.color}`} aria-hidden="true">
                  <HighlightIcon type={item.key} />
                </div>
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.title}</p>
                  <span className="highlight-sub">{item.sub}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
