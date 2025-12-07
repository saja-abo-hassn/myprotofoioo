import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';

interface HeaderProps {
  isModalOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ isModalOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const { language, setLanguage, t } = useLocalization();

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
      // Determine which section is currently active based on viewport position
      const offset = 150; // Offset to consider header height
      let currentSection = 'home';
      
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is close to the top of the viewport
          if (rect.top <= offset && rect.bottom >= offset) {
            currentSection = item.id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initially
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
          scrolled || isOpen ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-5'
        } ${isModalOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center relative">
          
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="relative z-50">
            <span className="text-2xl font-black tracking-tight text-white">
              Z4<span className="text-sky-500">DEV</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6 bg-slate-900/50 px-6 py-2 rounded-full border border-white/5 backdrop-blur-sm">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                  className={`text-sm font-medium transition-colors relative group py-1 ${
                    activeSection === item.id ? 'text-white' : 'text-slate-400 hover:text-white'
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

            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 hover:bg-white/5 hover:border-white/20 transition-all text-slate-300 hover:text-white"
              aria-label="Toggle Language"
            >
              <span className="text-xs font-bold">{language === 'en' ? 'AR' : 'EN'}</span>
            </button>
          </nav>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4 z-50">
             <button
              onClick={toggleLanguage}
              className="text-sm font-bold text-slate-300"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
              aria-label="Toggle menu"
            >
              <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
              <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4 group-hover:w-6'}`}></span>
              <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-6'}`}></span>
            </button>
          </div>
        </div>
        
        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-800/50">
           <div 
             className="h-full bg-gradient-to-r from-sky-500 via-teal-400 to-sky-500 transition-all duration-150 ease-out"
             style={{ width: `${scrollProgress * 100}%` }}
           ></div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-slate-950 z-40 flex flex-col justify-center items-center transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto clip-circle-full' : 'opacity-0 pointer-events-none clip-circle-0'
        }`}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sky-900/20 via-slate-950 to-slate-950 pointer-events-none"></div>
        
        <nav className="flex flex-col items-center gap-8 relative z-10">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
              className={`text-4xl font-bold transition-all duration-300 ${
                activeSection === item.id ? 'text-white scale-110' : 'text-slate-300 hover:text-white hover:scale-110'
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