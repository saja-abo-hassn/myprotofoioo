import React, { useState, useEffect, useMemo } from 'react';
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

  const navItems = useMemo(() => [
    { id: 'home', label: t.NAV_LINKS?.home || 'Home' },
    { id: 'about', label: t.NAV_LINKS?.about || 'About' },
    { id: 'experience', label: t.NAV_LINKS?.experience || 'Experience' },
    { id: 'projects', label: t.NAV_LINKS?.projects || 'Projects' },
    { id: 'contact', label: t.NAV_LINKS?.contact || 'Contact' },
  ], [t.NAV_LINKS]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(windowHeight === 0 ? 0 : totalScroll / windowHeight);

      // Scroll Spy Logic
      const offset = 200;
      let foundSection = 'home';

      // Detect if we are at the bottom of the page
      const isAtBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 100);

      if (isAtBottom) {
        foundSection = 'contact';
      } else {
        // Iterate through sections and find the last one that has passed the offset point
        for (const item of navItems) {
          const element = document.getElementById(item.id);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= offset) {
              foundSection = item.id;
            }
          }
        }
      }

      if (foundSection !== activeSection) {
        setActiveSection(foundSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [navItems, activeSection]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
  }, [isOpen]);

  const toggleLanguage = () => setLanguage(language === 'en' ? 'ar' : 'en');

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress * 100}%` }}></div>
      <header 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${
          scrolled || isOpen 
            ? 'bg-slate-950/80 backdrop-blur-2xl border-b border-white/5 py-4' 
            : 'bg-transparent py-8'
        } ${isModalOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center relative">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="relative z-[110] group">
            <span className="text-2xl font-black tracking-tighter text-white flex items-center" dir="ltr" style={{ direction: 'ltr', unicodeBidi: 'bidi-override' }}>
              Eng.<span className="text-rose-300 transition-colors duration-700 mx-0.5">SAJA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-300 ml-1 animate-pulse"></span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                  className={`text-xs font-black uppercase tracking-[0.2em] transition-all relative py-1 ${
                    activeSection === item.id ? 'text-white' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-rose-300 transition-transform duration-500 ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0'}`}></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4 border-l border-white/10 pl-10">
              <button 
                onClick={toggleLanguage} 
                className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all hover:bg-white/5"
              >
                <span className="text-[10px] font-black">{language === 'en' ? 'AR' : 'EN'}</span>
              </button>
            </div>
          </nav>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center gap-4 z-[110]">
            <button onClick={() => setIsOpen(!isOpen)} className="w-12 h-12 flex flex-col justify-center items-center gap-1.5 focus:outline-none">
              <span className={`h-0.5 bg-white transition-all duration-500 ${isOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'}`}></span>
              <span className={`h-0.5 bg-white transition-all duration-500 ${isOpen ? 'opacity-0' : 'w-5'}`}></span>
              <span className={`h-0.5 bg-white transition-all duration-500 ${isOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-8'}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Portal */}
      <div className={`fixed inset-0 z-[105] bg-slate-950 transition-all duration-700 ease-[cubic-bezier(0.8,0,0.2,1)] ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-10 px-10">
          {navItems.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
              className={`text-5xl font-black tracking-tighter transition-all duration-700 ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              } ${activeSection === item.id ? 'text-rose-300' : 'text-white/40'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {item.label}
            </a>
          ))}
          <div className={`flex gap-4 mt-10 transition-all duration-700 delay-[500ms] ${isOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
            <button onClick={toggleLanguage} className="btn-elite px-6 py-4">{language === 'en' ? 'العربية' : 'English'}</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;