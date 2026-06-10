import { useState, useEffect } from 'react';

export function useScrollSpy(ids, offset = 0) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      for (let i = ids.length - 1; i >= 0; i--) {
        const element = document.getElementById(ids[i]);
        if (element) {
          const { top } = element.getBoundingClientRect();
          // We use getBoundingClientRect().top + window.scrollY to get the absolute position
          const elementTop = top + window.scrollY;
          if (scrollPosition >= elementTop - 100) { // 100px buffer
            setActiveId(ids[i]);
            return;
          }
        }
      }
      
      // If we're at the top, activate the first one or clear
      if (window.scrollY === 0) {
        setActiveId(ids[0]);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [ids, offset]);

  return activeId;
}
