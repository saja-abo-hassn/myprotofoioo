
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = ['home', 'about', 'contact'];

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

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0d1117]/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-2xl font-bold text-white">
          I<span className="text-[#30a8f2]">A.</span>
        </a>

        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item); }}
              className="capitalize text-lg font-medium text-[#c9d1d9] hover:text-[#30a8f2] transition-colors duration-300 relative group"
            >
              {item}
              <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-[#30a8f2] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <button
          className="md:hidden z-50 text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-bars text-2xl"></i>}
        </button>

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed top-0 left-0 w-full h-full bg-[#0d1117]/95 backdrop-blur-lg flex flex-col justify-center items-center transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item); }}
              className="capitalize text-3xl font-bold my-6 text-[#c9d1d9] hover:text-[#30a8f2] transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
