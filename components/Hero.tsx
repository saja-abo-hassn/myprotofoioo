import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import TypingAnimator from './TypingAnimator';

const Hero: React.FC = () => {
  const { t } = useLocalization();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Dynamic Aura Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[50%] h-[50%] bg-sky-500/10 dark:bg-sky-500/20 blur-[150px] animate-glow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[50%] h-[50%] bg-teal-500/10 dark:bg-teal-500/20 blur-[150px] animate-glow-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Content Side */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 backdrop-blur-md mb-8 animate-fade-in-up">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 dark:text-white/60">Available for Engineering Roles</span>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-[100px] font-black tracking-tighter leading-[0.85] mb-10">
              <span className="block text-slate-900 dark:text-white opacity-40 text-2xl sm:text-3xl font-medium tracking-normal mb-6">Backend Engineer</span>
              <span className="block bg-gradient-to-r from-sky-600 via-slate-800 to-teal-600 dark:from-sky-400 dark:via-white dark:to-teal-400 bg-clip-text text-transparent drop-shadow-2xl">Izzedeen</span>
              <span className="block text-slate-900 dark:text-white">Alfarra.</span>
            </h1>

            <div className="max-w-xl text-lg sm:text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-12">
              <TypingAnimator text={t.HERO.title} speed={25} />
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('about')}
                className="btn-elite btn-elite-primary text-sm tracking-widest shadow-[0_20px_40px_-15px_rgba(14,165,233,0.5)]"
              >
                <span>About Me</span>
                <i className="fas fa-chevron-right text-xs"></i>
              </button>
              
              <a
                href="https://calendly.com/izzedeenalfarra123/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-elite text-sm tracking-widest"
              >
                <i className="fas fa-calendar text-sky-500 dark:text-sky-400"></i>
                <span>Coffee Chat</span>
              </a>
            </div>
          </div>

          {/* Image Side */}
          <div className="flex-1 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group animate-float">
              {/* Geometric Frame Elements */}
              <div className="absolute -inset-4 border border-slate-900/5 dark:border-white/5 rounded-[3rem] animate-spin-slow pointer-events-none"></div>
              
              {/* Main Image Container */}
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[480px] lg:h-[480px] rounded-[2.5rem] overflow-hidden border border-slate-900/10 dark:border-white/10 shadow-2xl bg-slate-200 dark:bg-slate-900 ring-8 ring-slate-900/5 dark:ring-white/5">
                <img 
                  src="https://res.cloudinary.com/dum7hf1zx/image/upload/v1771148043/1769523702131_yyuzv0.png"
                  alt="Izzedeen Alfarra Profile" 
                  className="w-full h-full object-cover transition-all duration-700 transform group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop";
                  }}
                />
                
                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-40 dark:opacity-60"></div>
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                   <div className="text-left">
                      <p className="text-white/60 dark:text-white/40 text-[10px] uppercase tracking-widest font-black mb-1">Status</p>
                      <p className="text-white font-bold text-sm tracking-tight">System Online v.2026</p>
                   </div>
                   <div className="w-12 h-12 bg-white/20 dark:bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
                      <i className="fas fa-terminal text-sky-400"></i>
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;