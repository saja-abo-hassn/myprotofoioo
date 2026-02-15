import React, { useState, useEffect, useMemo } from 'react';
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

  const navItems = useMemo(() => [
    { id: 'home', label: t.NAV_LINKS.home },
    { id: 'about', label: t.NAV_LINKS.about },
    { id: 'videos', label: t.NAV_LINKS.videos },
    { id: 'articles', label: t.NAV_LINKS.articles },
    { id: 'contact', label: t.NAV_LINKS.contact },
  ], [t.NAV_LINKS]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(windowHeight === 0 ? 0 : totalScroll / windowHeight);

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

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const toggleLanguage = () => setLanguage(language === 'en' ? 'ar' : 'en');

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || isOpen 
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-white/5 py-3 shadow-sm' 
          : 'bg-transparent py-5'
      } ${isModalOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative">
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="relative z-50">
          <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Z4<span className="text-sky-500">DEV</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-6 bg-white/50 dark:bg-slate-900/50 px-6 py-2 rounded-full border border-slate-200/50 dark:border-white/5 backdrop-blur-sm shadow-sm">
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
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-sky-500 to-teal-400 transition-transform duration-300 ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="w-10 h-10 rounded-full border border-slate-200/50 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-all">
              <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button onClick={toggleLanguage} className="w-10 h-10 rounded-full border border-slate-200/50 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 transition-all">
              <span className="text-xs font-bold">{language === 'en' ? 'AR' : 'EN'}</span>
            </button>
          </div>
        </nav>

        <div className="md:hidden flex items-center gap-4 z-50">
          <button onClick={() => setIsOpen(!isOpen)} className="w-10 h-10 flex flex-col justify-center items-center gap-1.5" aria-label="Toggle menu">
            <span className={`h-0.5 bg-slate-900 dark:bg-white transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
            <span className={`h-0.5 bg-slate-900 dark:bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4'}`}></span>
            <span className={`h-0.5 bg-slate-900 dark:bg-white transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-6'}`}></span>
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-200/50 dark:bg-slate-800/50">
         <div className="h-full bg-gradient-to-r from-sky-500 to-teal-400 transition-all duration-150" style={{ width: `${scrollProgress * 100}%` }}></div>
      </div>
    </header>
  );
};

export default Header;