import React, { Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import useScrollSpy from '../hooks/useScrollSpy';
import Hero from '../components/Hero';

const About = React.lazy(() => import('../components/About'));
const Skills = React.lazy(() => import('../components/Skills'));
const Experience = React.lazy(() => import('../components/Experience'));
const Projects = React.lazy(() => import('../components/Projects'));
const Certificates = React.lazy(() => import('../components/Certificates'));
const Contact = React.lazy(() => import('../components/Contact'));

const SECTIONS = ['hero', 'about', 'skills', 'experience', 'projects', 'certificates', 'contact'];

const HomePage = () => {
  const location = useLocation();
  const activeSection = useScrollSpy(SECTIONS, 150);

  useEffect(() => {
    // Scroll to section on initial load or route change
    let hash = location.hash ? location.hash.replace('#', '') : location.pathname.substring(1);
    if (!hash) hash = 'hero';
    
    if (SECTIONS.includes(hash)) {
      const element = document.getElementById(hash);
      if (element) {
        setTimeout(() => {
          const yOffset = -80; // Navbar offset
          const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 100);
      } else if (hash === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [location]);

  // Generate dynamic title based on active section
  const pageTitle = activeSection && activeSection !== 'hero' 
    ? activeSection.charAt(0).toUpperCase() + activeSection.slice(1) 
    : 'Home';

  return (
    <main>
      <SEO 
        title={pageTitle} 
        description="Purnansh Patel - A dedicated Computer Science student and Frontend Developer focused on building secure, scalable, and user-focused web applications."
      />
      <Hero />
      <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center">Loading...</div>}>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
      </Suspense>
    </main>
  );
};

export default HomePage;
