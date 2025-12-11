import React, { useEffect, useState } from 'react';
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

// Custom hook for scroll animations
const useScrollAnimate = (isOffline: boolean) => {
  useEffect(() => {
    if (isOffline) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>('.section-animate'));
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1 
    });

    sections.forEach(section => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, [isOffline]);
};

const App: React.FC = () => {
  const isOffline = useOfflineStatus();
  useScrollAnimate(isOffline);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && (hash.startsWith('#article-') || hash.startsWith('#project-') || hash.startsWith('#videos'))) {
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('highlight-item');
          setTimeout(() => {
            element.classList.remove('highlight-item');
          }, 2500);
        }
      }, 500);
    }
  }, []);


  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 leading-relaxed overflow-x-hidden transition-colors duration-300">
      {/* Global Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-300/20 dark:bg-indigo-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal-300/20 dark:bg-teal-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-sky-300/20 dark:bg-sky-900/10 rounded-full blur-[100px]"></div>
      </div>

      {isOffline ? (
        <OfflineGame />
      ) : (
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header isModalOpen={isCvModalOpen} />
          
          <main className="flex-grow container mx-auto px-4 sm:px-6 py-8 flex flex-col gap-20 lg:gap-32">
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
        </div>
      )}
    </div>
  );
};

export default App;