import React, { useEffect } from 'react';
import { PROFILE } from '../data/portfolioData.js';

export default function ProjectModal({ project, onClose, onGithubClick }) {
  useEffect(() => {
    if (!project) return undefined;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close project details">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal-thumb-wrap">
          <img src={project.image} alt={project.alt} />
        </div>

        <div className="modal-body">
          <div className="modal-meta">
            <span className="modal-role">{project.role}</span>
            <span className="modal-period">{project.fullPeriod}</span>
          </div>
          <h3 className="modal-title" id="modalTitle">
            {project.title}
          </h3>
          <p className="modal-summary">{project.summary}</p>

          <h4 className="modal-subtitle">Key Highlights</h4>
          <ul className="modal-highlights">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag.label} className={`tag ${tag.cls}`}>
                {tag.label}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                <span>Live Vercel App</span>
              </a>
            )}
            <a href="#contact" className={project.liveUrl ? 'btn btn-outline btn-sm' : 'btn btn-primary btn-sm'} onClick={onClose}>
              <span>Discuss This Project</span>
            </a>
            <a
              href={project.githubUrl || PROFILE.githubUrl || '#contact'}
              target={(project.githubUrl || PROFILE.githubUrl) ? '_blank' : undefined}
              rel={(project.githubUrl || PROFILE.githubUrl) ? 'noopener noreferrer' : undefined}
              onClick={project.githubUrl ? undefined : onGithubClick}
              className="btn btn-outline btn-sm"
            >
              <svg className="icon-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.13-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
