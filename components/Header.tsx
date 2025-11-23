
import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';

interface HeaderProps {
  isModalOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ isModalOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLocalization();

  const triggerHapticFeedback = () => {
    if (navigator.vibrate) {
      navigator.vibrate(10); // A short, subtle vibration
    }
  };

  const navItems = [
    { id: 'home', label: t.NAV_LINKS.home },
    { id: 'about', label: t.NAV_LINKS.about },
    { id: 'projects', label: t.NAV_LINKS.projects },
    { id: 'videos', label: t.NAV_LINKS.videos },
    { id: 'articles', label: t.NAV_LINKS.articles },
    { id: 'contact', label: t.NAV_LINKS.contact },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleLanguage = () => {
    triggerHapticFeedback();
    setLanguage(language === 'en' ? 'ar' : 'en');
  };
  
  const toggleMenu = () => {
    triggerHapticFeedback();
    setIsOpen(!isOpen);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-slate-950/60 backdrop-blur-xl border-b border-white/10 ${isModalOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-teal-500">
            Z4DEV
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                className="capitalize text-lg font-medium text-slate-300 hover:text-white transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r rtl:bg-gradient-to-l from-sky-400 to-teal-500 rounded-full transition-transform duration-300 scale-x-0 group-hover:scale-x-100 origin-center"></span>
              </a>
            ))}
            <button
              onClick={toggleLanguage}
              className="font-medium text-slate-300 hover:text-white transition-all duration-300 bg-white/5 px-4 h-10 flex items-center justify-center rounded-full border border-white/10 hover:border-white/30 group"
              aria-label="Toggle Language"
              title="Toggle Language"
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold text-base">{language === 'en' ? 'AR' : 'EN'}</span>
                <i className="fas fa-globe text-lg text-slate-400 group-hover:text-white transition-colors"></i>
              </div>
            </button>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="font-medium text-slate-300 hover:text-white transition-all duration-300 bg-transparent px-3 h-10 flex items-center justify-center rounded-full hover:bg-white/10 group"
              aria-label="Toggle Language"
              title="Toggle Language"
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold text-base">{language === 'en' ? 'AR' : 'EN'}</span>
                <i className="fas fa-globe text-lg text-slate-400 group-hover:text-white transition-colors"></i>
              </div>
            </button>
            <button
              className="z-50 text-slate-200 w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-bars text-2xl"></i>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-full bg-slate-950/80 backdrop-blur-xl z-40 flex flex-col justify-center items-center transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {navItems.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
            className={`capitalize text-3xl font-bold my-6 text-slate-100 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r rtl:hover:bg-gradient-to-l from-sky-400 to-teal-500 transition-all duration-300 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={{ transitionDelay: `${isOpen ? index * 100 : 0}ms` }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
};

export default Header;
