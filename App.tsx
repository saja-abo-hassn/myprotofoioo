import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';
import ScrollToTopButton from './components/ScrollToTopButton';

const AnimatedBackground: React.FC = () => (
  <div className="animated-background" aria-hidden="true">
    <div className="blob blob1"></div>
    <div className="blob blob2"></div>
  </div>
);

// Custom hook for scroll animations
const useScrollAnimate = () => {
  const sectionsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    sectionsRef.current = Array.from(document.querySelectorAll('.section-animate'));
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1
    });

    sectionsRef.current.forEach(section => {
      if(section) observer.observe(section);
    });

    return () => {
      // FIX: Corrected variable name from 'sections' to 'sectionsRef'.
      sectionsRef.current.forEach(section => {
        if(section) observer.unobserve(section);
      });
    };
  }, []);
};

const ScrollProgressBar: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setScrollPercentage(scrolled);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[60] pointer-events-none" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div 
        className="h-full bg-gradient-to-r from-sky-500 to-teal-500 transition-all duration-150 ease-out" 
        style={{ width: `${scrollPercentage}%` }}
      ></div>
    </div>
  );
};


const App: React.FC = () => {
  useScrollAnimate();

  return (
    <div className="bg-slate-950 text-slate-50 leading-relaxed selection:bg-teal-500/30 selection:text-white relative z-10">
      <ScrollProgressBar />
      <AnimatedBackground />
      <Header />
      <main className="container mx-auto px-6 relative z-10">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <AIChatWidget />
      <ScrollToTopButton />
    </div>
  );
};

export default App;