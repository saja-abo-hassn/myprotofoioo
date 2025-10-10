import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, t } = useLocalization();

  const navItems = [
    { id: 'home', label: t.NAV_LINKS.home },
    { id: 'about', label: t.NAV_LINKS.about },
    { id: 'projects', label: t.NAV_LINKS.projects },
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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effect to prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Effect to close mobile menu on window resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) { // md breakpoint in Tailwind is 768px
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-xl shadow-md border-b border-slate-800' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-3xl font-bold">
            <span className="text-sky-500">IA</span>
          </a>

          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                className="capitalize text-lg font-medium text-slate-300 hover:text-sky-400 transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-0 h-1 bg-sky-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <button
              onClick={toggleLanguage}
              className="text-lg font-medium text-slate-300 hover:text-sky-400 transition-colors duration-300 bg-slate-800/50 px-3 py-1 rounded-md border border-slate-700 hover:border-sky-600"
              aria-label="Toggle Language"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>
          </nav>

          <button
            className="md:hidden z-50 text-slate-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-bars text-2xl"></i>}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-full bg-slate-900/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full'}`}
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
            className="capitalize text-3xl font-bold my-6 text-slate-100 hover:text-sky-400 transition-all duration-300"
          >
            {item.label}
          </a>
        ))}
        <div className="flex items-center gap-6 mt-6">
            <button
            onClick={toggleLanguage}
            className="text-2xl font-bold text-slate-100 hover:text-sky-400 transition-colors duration-300 bg-slate-800 px-4 py-2 rounded-md border border-slate-700"
            aria-label="Toggle Language"
            >
            {language === 'en' ? 'العربية' : 'English'}
            </button>
        </div>
      </div>
    </>
  );
};

export default Header;