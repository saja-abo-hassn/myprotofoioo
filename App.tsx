
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import { useOfflineStatus } from './hooks/useOfflineStatus';
import OfflineGame from './components/OfflineGame';
import CVModal from './components/CVModal';
import Mentorship from './components/Mentorship';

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
    if (hash && (hash.startsWith('#article-') || hash.startsWith('#videos'))) {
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
      {isOffline ? (
        <OfflineGame />
      ) : (
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header isModalOpen={isCvModalOpen} />
          
          <main className="flex-grow container mx-auto px-4 sm:px-6 py-8 flex flex-col gap-20 lg:gap-40">
            <Hero />
            <About />
            <Mentorship />
            <Projects />
            <Contact onOpenCvModal={() => setIsCvModalOpen(true)} />
          </main>
          
          <Footer />
          <ScrollToTopButton />
          {isCvModalOpen && <CVModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />}
        </div>
      )}
    </div>
  );
};

export default App;
