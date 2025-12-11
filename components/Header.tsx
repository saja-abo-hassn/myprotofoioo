import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  isModalOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ isModalOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const { language, setLanguage, t } = useLocalization();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: 'home', label: t.NAV_LINKS.home },
    { id: 'about', label: t.NAV_LINKS.about },
    { id: 'projects', label: t.NAV_LINKS.projects },
    { id: 'videos', label: t.NAV_LINKS.videos },
    { id: 'articles', label: t.NAV_LINKS.articles },
    { id: 'contact', label: t.NAV_LINKS.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // 1. Navbar Background Logic
      setScrolled(window.scrollY > 50);

      // 2. Scroll Progress Bar Logic
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = windowHeight === 0 ? 0 : totalScroll / windowHeight;
      setScrollProgress(progress);

      // 3. Active Section Logic (Scroll Spy)
      const offset = 150; 
      let currentSection = 'home';
      
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom >= offset) {
            currentSection = item.id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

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

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled || isOpen 
            ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-white/5 py-3 shadow-sm dark:shadow-none' 
            : 'bg-transparent py-5'
        } ${isModalOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center relative">
          
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="relative z-50">
            <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white transition-colors">
              Z4<span className="text-sky-500">DEV</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-6 bg-white/50 dark:bg-slate-900/50 px-6 py-2 rounded-full border border-slate-200/50 dark:border-white/5 backdrop-blur-sm transition-colors shadow-sm dark:shadow-none">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                  className={`text-sm font-medium transition-colors relative group py-1 ${
                    activeSection === item.id ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {/* Active Indicator Underline */}
                  <span 
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-sky-500 to-teal-400 transition-transform duration-300 origin-right ${
                      activeSection === item.id ? 'scale-x-100 origin-left' : 'scale-x-0 group-hover:scale-x-100 group-hover:origin-left'
                    }`}
                  ></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200/50 dark:border-white/10 bg-white/50 dark:bg-transparent hover:bg-slate-100 dark:hover:bg-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-white"
                aria-label="Toggle Theme"
              >
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
              
              <button
                onClick={toggleLanguage}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200/50 dark:border-white/10 bg-white/50 dark:bg-transparent hover:bg-slate-100 dark:hover:bg-white/5 hover:border-slate-300 dark:hover:border-white/20 transition-all text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                aria-label="Toggle Language"
              >
                <span className="text-xs font-bold">{language === 'en' ? 'AR' : 'EN'}</span>
              </button>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4 z-50">
             <button
              onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center text-slate-600 dark:text-slate-300"
            >
              <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
             <button
              onClick={toggleLanguage}
              className="text-sm font-bold text-slate-600 dark:text-slate-300"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
              aria-label="Toggle menu"
            >
              <span className={`h-0.5 bg-slate-900 dark:bg-white transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
              <span className={`h-0.5 bg-slate-900 dark:bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4 group-hover:w-6'}`}></span>
              <span className={`h-0.5 bg-slate-900 dark:bg-white transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-6'}`}></span>
            </button>
          </div>
        </div>
        
        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-200/50 dark:bg-slate-800/50">
           <div 
             className="h-full bg-gradient-to-r from-sky-500 via-teal-400 to-sky-500 transition-all duration-150 ease-out"
             style={{ width: `${scrollProgress * 100}%` }}
           ></div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white dark:bg-slate-950 z-40 flex flex-col justify-center items-center transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto clip-circle-full' : 'opacity-0 pointer-events-none clip-circle-0'
        }`}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sky-100/40 via-white to-white dark:from-sky-900/20 dark:via-slate-950 dark:to-slate-950 pointer-events-none"></div>
        
        <nav className="flex flex-col items-center gap-8 relative z-10">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
              className={`text-4xl font-bold transition-all duration-300 ${
                activeSection === item.id ? 'text-slate-900 dark:text-white scale-110' : 'text-slate-400 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:scale-110'
              } ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;