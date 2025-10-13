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
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/50 backdrop-blur-lg border-b border-slate-800' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-teal-500">
            IA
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
              className="text-xl font-medium text-slate-300 hover:text-white transition-all duration-300 bg-white/5 w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:border-white/30"
              aria-label="Toggle Language"
              title="Toggle Language"
            >
              <span>{language === 'ar' ? '🇵🇸' : '🇬🇧'}</span>
            </button>
          </nav>

          <button
            className="md:hidden z-50 text-slate-200 w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-bars text-2xl"></i>}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-full bg-slate-950/80 backdrop-blur-xl z-40 flex flex-col justify-center items-center transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full'}`}
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
            className="capitalize text-3xl font-bold my-6 text-slate-100 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r rtl:hover:bg-gradient-to-l from-sky-400 to-teal-500 transition-all duration-300"
          >
            {item.label}
          </a>
        ))}
        <div className="flex items-center gap-6 mt-6">
            <button
            onClick={toggleLanguage}
            className="text-4xl text-slate-100 hover:text-sky-400 transition-colors duration-300 bg-white/5 w-16 h-16 flex items-center justify-center rounded-full border border-white/10"
            aria-label="Toggle Language"
            title="Toggle Language"
            >
              <span>{language === 'ar' ? '🇵🇸' : '🇬🇧'}</span>
            </button>
        </div>
      </div>
    </>
  );
};

export default Header;