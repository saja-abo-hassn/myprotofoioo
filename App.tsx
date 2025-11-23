
import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';
import ScrollToTopButton from './components/ScrollToTopButton';
import { useOfflineStatus } from './hooks/useOfflineStatus';
import OfflineGame from './components/OfflineGame';
import Articles from './components/Articles';
import Videos from './components/Videos';
import CVModal from './components/CVModal';

const AnimatedBackground: React.FC = () => (
  <div className="animated-background" aria-hidden="true">
    <div className="blob blob1"></div>
    <div className="blob blob2"></div>
  </div>
);

// Custom hook for scroll animations
const useScrollAnimate = (isOffline: boolean) => {
  useEffect(() => {
    // If the app is offline, there are no sections to animate, so we exit early.
    if (isOffline) {
      return;
    }

    // Select all elements that need a scroll-triggered animation.
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.section-animate'));
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // When a section enters the viewport, add the 'visible' class to trigger the animation.
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // For performance, once the animation is triggered, we don't need to observe it anymore.
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1 // Trigger when at least 10% of the element is visible.
    });

    sections.forEach(section => {
      observer.observe(section);
    });

    // Cleanup function: This runs when the component unmounts or when the `isOffline` dependency changes.
    // It's crucial for preventing memory leaks by stopping the observer.
    return () => {
      observer.disconnect();
    };
  }, [isOffline]); // Re-run this effect whenever the offline status changes.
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
  const isOffline = useOfflineStatus();
  useScrollAnimate(isOffline);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    // Check if the hash is for an article, project, or video
    if (hash && (hash.startsWith('#article-') || hash.startsWith('#project-') || hash.startsWith('#videos'))) {
      // A brief delay ensures that the components have rendered.
      setTimeout(() => {
        // The ID in the hash includes '#', so we remove it with substring(1)
        const element = document.getElementById(hash.substring(1));
        if (element) {
          // Scroll to the element with a smooth behavior and center it in the view
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          
          // Add a temporary highlight effect for better user feedback
          element.classList.add('highlight-item');
          setTimeout(() => {
            element.classList.remove('highlight-item');
          }, 2500); // The highlight lasts for 2.5 seconds
        }
      }, 500); // 500ms delay
    }
  }, []); // Empty dependency array means this runs once on mount


  return (
    <div className="bg-slate-950 text-slate-50 leading-relaxed selection:bg-teal-500/30 selection:text-white">
      <AnimatedBackground />
      {isOffline ? (
        <OfflineGame />
      ) : (
        <>
          <ScrollProgressBar />
          <Header isModalOpen={isCvModalOpen} />
          <main className="container mx-auto px-6 relative z-10 flex flex-col gap-12 lg:gap-24">
            <Hero />
            <About />
            <Projects />
            <Videos />
            <Articles />
            <Contact onOpenCvModal={() => setIsCvModalOpen(true)} />
          </main>
          <Footer />
          <AIChatWidget />
          <ScrollToTopButton />
          {isCvModalOpen && <CVModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />}
        </>
      )}
    </div>
  );
};

export default App;