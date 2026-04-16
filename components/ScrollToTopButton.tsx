import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const ScrollToTopButton: React.FC = () => {
  const { t } = useLocalization();
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className={`fixed z-[10001] w-12 h-12 glass-card !rounded-full text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110
        ${isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      aria-label={t.SCROLL_TO_TOP.label}
      title={t.SCROLL_TO_TOP.label}
      style={{ 
        bottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
        left: 'calc(1.5rem + env(safe-area-inset-left))'
      }}
    >
      <i className="fas fa-arrow-up text-lg"></i>
    </button>
  );
};

export default ScrollToTopButton;