import React from 'react';
import { PROFICIENCY, SKILL_CATEGORIES } from '../data/portfolioData.js';

function SkillIcon({ type }) {
  switch (type) {
    case 'languages':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'frontend':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 'backend':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case 'databases':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
  }
}

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            <span>TECHNICAL SKILLS</span>
          </div>
          <p className="section-subtitle">Full stack technologies I work with.</p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <article
              key={cat.key}
              className={`glass-card skill-card reveal${idx > 0 ? ` reveal-delay-${Math.min(idx, 4)}` : ''}`}
            >
              <div className={`skill-icon ${cat.color}`} aria-hidden="true">
                <SkillIcon type={cat.key} />
              </div>
              <h3>{cat.title}</h3>
              <p>{cat.items}</p>
            </article>
          ))}
        </div>

        <div className="proficiency-strip glass-card reveal">
          {PROFICIENCY.map((group, idx) => (
            <React.Fragment key={group.label}>
              {idx > 0 && <div className="prof-divider" aria-hidden="true" />}
              <div className="prof-item">
                <span className={`prof-label ${group.level}`}>{group.label}</span>
                <div className="prof-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
