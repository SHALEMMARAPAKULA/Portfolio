import React, { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData.js';

export default function Hero({ onGithubClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let particles = [];
    const colors = [
      'rgba(167, 139, 250, 0.55)',
      'rgba(124, 58, 237, 0.48)',
      'rgba(221, 214, 254, 0.35)',
    ];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(48, Math.floor((width * height) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    let rafId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <div className="status-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">Hi, I’m</span>
            <span className="hero-name">
              {PROFILE.firstPart} <span className="gradient-violet">{PROFILE.highlightPart}</span>
            </span>
            <span className="hero-role gradient-blue">{PROFILE.role}</span>
          </h1>

          <p className="hero-tagline">
            {PROFILE.taglines.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span className="sep" aria-hidden="true">|</span>}
                <span className={idx === PROFILE.taglines.length - 1 ? 'accent-cyan' : ''}>
                  {item}
                </span>
              </React.Fragment>
            ))}
          </p>

          <p className="hero-desc">{PROFILE.heroDescription}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>View My Projects</span>
            </a>

            <a href="#contact" className="btn btn-outline">
              <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>Contact Me</span>
            </a>

            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={PROFILE.githubUrl || '#contact'}
              target={PROFILE.githubUrl ? '_blank' : undefined}
              rel={PROFILE.githubUrl ? 'noopener noreferrer' : undefined}
              onClick={onGithubClick}
              className="social-icon"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.13-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="social-icon linkedin" aria-label="LinkedIn profile" title="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="social-icon email" aria-label="Send email" title={PROFILE.email}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
            <a href={`tel:${PROFILE.phoneHref}`} className="social-icon phone" aria-label="Call phone" title={PROFILE.phone}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Hero Right Visual */}
        <div className="hero-visual reveal reveal-delay-2">
          <div className="hero-stage">
            <div className="hero-glow-ring ring-1" aria-hidden="true" />
            <div className="hero-glow-ring ring-2" aria-hidden="true" />

            <div className="hero-image-wrap">
              <img
                src="/images/hero-laptop.jpg"
                alt="3D glowing developer laptop displaying code brackets surrounded by neon orbital rings"
                className="hero-laptop-img"
              />
            </div>

            {/* Floating Full Stack Tech Badges (React, HTML5, JavaScript, Node.js) */}
            <div className="tech-float tech-react" aria-label="React">
              <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="2.1" fill="#38bdf8" stroke="none" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
              </svg>
              <span>React</span>
            </div>

            <div className="tech-float tech-html" aria-label="HTML5">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 2l1.64 18.2L12 22l7.36-1.8L21 2H3z" fill="#E34F26" />
                <path d="M12 3.6v16.8l5.95-1.46L19.35 3.6H12z" fill="#EF652A" />
                <text x="12" y="15.5" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="9.5" fill="#fff">
                  5
                </text>
              </svg>
              <span>HTML5</span>
            </div>

            <div className="tech-float tech-js" aria-label="JavaScript">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
                <text x="12.2" y="17.8" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="11.2" textAnchor="middle" fill="#111827">
                  JS
                </text>
              </svg>
              <span>JavaScript</span>
            </div>

            <div className="tech-float tech-node" aria-label="Node.js">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
                  fill="rgba(74, 222, 128, 0.16)"
                  stroke="#4ade80"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <text x="12" y="15" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="8.2" textAnchor="middle" fill="#86efac">
                  JS
                </text>
              </svg>
              <span>Node.js</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
