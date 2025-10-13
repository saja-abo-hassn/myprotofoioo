import React, { useState, useEffect } from 'react';

const ScrollToTopButton: React.FC = () => {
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
      className={`fixed z-50 w-12 h-12 bg-slate-800/80 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-slate-700 hover:bg-sky-500 hover:border-sky-500 hover:scale-110
        ${isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      aria-label="Go to top"
      title="Go to top"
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