import { useEffect, useState } from 'react';

const useScrollSpy = (sectionIds, offset = 100) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      let currentSection = activeSection;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            currentSection = id;
            break;
          }
        }
      }

      if (currentSection && currentSection !== activeSection) {
        setActiveSection(currentSection);
        // Only update history if it's the home page context to keep URLs clean
        const newPath = currentSection === 'hero' ? '/' : `/${currentSection}`;
        
        // Prevent adding new history entries rapidly while scrolling
        if (window.location.pathname !== newPath && !window.location.pathname.startsWith('/links') && !window.location.pathname.startsWith('/booking')) {
           window.history.replaceState(null, '', newPath);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to determine initial section
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sectionIds, offset, activeSection]);

  return activeSection;
};

export default useScrollSpy;
