import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import TypingAnimator from './TypingAnimator';

const Hero: React.FC = () => {
  const { t } = useLocalization();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 px-6 overflow-hidden">
      {/* Background Volumetric Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[70%] h-[70%] bg-sky-500/10 blur-[150px] animate-glow transition-colors duration-1000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[70%] h-[70%] bg-teal-500/10 blur-[150px] animate-glow transition-colors duration-1000" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-20">
          
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/5 backdrop-blur-md mb-10 animate-fade-in-up">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500 transition-colors"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">Engineering Scalable Futures</span>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-[110px] font-black tracking-tighter leading-[0.85] mb-12">
              <span className="block text-white/20 text-3xl font-medium tracking-normal mb-8">Backend Architect</span>
              <span className="block bg-gradient-to-r from-sky-400 via-white to-sky-300 bg-clip-text text-transparent transition-all duration-1000">Izzedeen</span>
              <span className="block text-white">Alfarra.</span>
            </h1>

            <div className="max-w-xl text-xl text-slate-400 font-medium leading-relaxed mb-14 mx-auto lg:mx-0">
              <TypingAnimator text={t.HERO.title} speed={25} />
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('about')}
                className="btn-elite btn-primary py-5 px-10 text-sm shadow-2xl"
              >
                <span>Discover Core</span>
                <i className="fas fa-arrow-right text-xs"></i>
              </button>
              
              <a
                href="https://calendly.com/izzedeenalfarra123/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-elite py-5 px-10 text-sm"
              >
                <i className="fas fa-coffee text-sky-400 transition-colors"></i>
                <span>Coffee Chat</span>
              </a>
            </div>
          </div>

          {/* Visualization */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group animate-float">
              <div className="absolute -inset-10 border border-white/5 rounded-[4rem] animate-spin-slow pointer-events-none"></div>
              
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[540px] lg:h-[540px] rounded-[3.5rem] overflow-hidden border border-white/10 ring-8 ring-white/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] transition-all duration-1000">
                <img 
                  src="https://res.cloudinary.com/dum7hf1zx/image/upload/v1771148043/1769523702131_yyuzv0.png"
                  alt="Profile" 
                  className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                
                <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between">
                   <div className="text-left">
                      <p className="text-white/30 text-[9px] uppercase tracking-[0.4em] font-black mb-1">Status</p>
                      <p className="text-white font-black text-lg tracking-tight">ENGR_PROD_2026</p>
                   </div>
                   <div className="w-16 h-16 bg-white/10 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl group-hover:rotate-6 transition-transform">
                      <i className="fas fa-microchip text-sky-400 transition-colors text-xl"></i>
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