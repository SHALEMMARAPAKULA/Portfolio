import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import Toast from './components/Toast.jsx';
import { PROFILE } from './data/portfolioData.js';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  const showToast = useCallback((message) => {
    setToastMsg(message);
  }, []);

  useEffect(() => {
    if (!toastMsg) return undefined;
    const timer = setTimeout(() => setToastMsg(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const handleGithubClick = useCallback(
    (e) => {
      if (!PROFILE.githubUrl) {
        e.preventDefault();
        showToast('Add your GitHub URL in src/data/portfolioData.js (PROFILE.githubUrl)');
      }
    },
    [showToast]
  );

  // Scroll-reveal observer & active section tracking
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll('main section[id]');
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => navObserver.observe(s));

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="bg-ambient" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <Navbar activeSection={activeSection} />

      <main>
        <Hero onGithubClick={handleGithubClick} />
        <About />
        <Skills />
        <Projects
          onSelectProject={setSelectedProject}
          onGithubClick={handleGithubClick}
        />
        <Education />
        <Contact showToast={showToast} onGithubClick={handleGithubClick} />
      </main>

      <Footer onGithubClick={handleGithubClick} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onGithubClick={handleGithubClick}
      />

      <Toast message={toastMsg} />
    </>
  );
}
