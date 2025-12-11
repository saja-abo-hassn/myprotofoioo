import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import TypingAnimator from './TypingAnimator';

const Hero: React.FC = () => {
  const { t } = useLocalization();

  const triggerHapticFeedback = () => {
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-[90vh] flex items-center justify-center relative section-animate pt-24 lg:pt-0">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-400/20 dark:bg-sky-500/20 rounded-full blur-[100px] opacity-30 pointer-events-none z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-teal-400/20 dark:bg-teal-500/20 rounded-full blur-[80px] opacity-20 pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 mb-6 backdrop-blur-sm animate-fade-in-up shadow-sm">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
               <span className="text-xs font-medium text-slate-700 dark:text-slate-300 uppercase tracking-wider">Available for work</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-slate-50 leading-[1.1] mb-6 tracking-tight">
              <span className="block text-slate-600 dark:text-slate-300 text-2xl sm:text-3xl lg:text-4xl font-semibold mb-2">{t.HERO.greeting}</span>
              <span className="text-gradient">{t.HERO.name}</span>
            </h1>

            <div className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed min-h-[60px]">
               <TypingAnimator text={t.HERO.title} speed={40} />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  scrollToSection('projects');
                }}
                className="group relative px-8 py-4 bg-gradient-to-r from-sky-500 to-teal-600 rounded-full text-white font-bold shadow-lg shadow-sky-500/25 overflow-hidden transition-all hover:scale-105 hover:shadow-sky-500/40"
              >
                <span className="relative z-10 flex items-center gap-2">
                   {t.NAV_LINKS.projects} <i className="fas fa-arrow-right transform group-hover:translate-x-1 transition-transform"></i>
                </span>
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shine_1s_infinite]"></div>
              </button>
              
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  scrollToSection('contact');
                }}
                className="px-8 py-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-full text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-all hover:scale-105"
              >
                {t.HERO.contactButton}
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-slate-500 dark:text-slate-500">
               <a href="https://github.com/z4dev" target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors text-2xl"><i className="fab fa-github"></i></a>
               <a href="https://www.linkedin.com/in/z4dev" target="_blank" rel="noreferrer" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors text-2xl"><i className="fab fa-linkedin"></i></a>
               <a href="https://www.youtube.com/@EzzAldeenDev" target="_blank" rel="noreferrer" className="hover:text-red-500 transition-colors text-2xl"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          {/* Image Content */}
          <div className="flex-1 order-1 lg:order-2 flex justify-center lg:justify-end relative">
             <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[450px] lg:h-[450px]">
                {/* Decorative Circles */}
                <div className="absolute inset-0 rounded-full border border-sky-500/20 animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 rounded-full border border-teal-500/20 animate-[spin_15s_linear_infinite_reverse]"></div>
                
                {/* Main Image */}
                <div className="absolute inset-0 m-4 rounded-full overflow-hidden border-4 border-white/50 dark:border-slate-900 shadow-2xl bg-slate-100 dark:bg-slate-800 relative z-10 group">
                    <img 
                      src="https://res.cloudinary.com/da7it6zox/image/upload/w_800,h_800,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png"
                      alt="Izzedeen Alfarra" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-4 -left-4 sm:top-10 sm:-left-4 lg:-left-10 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xl animate-float z-20 flex items-center gap-2 sm:gap-3 scale-75 sm:scale-100 origin-top-left">
                    <i className="fab fa-node-js text-green-600 dark:text-green-500 text-lg sm:text-2xl"></i>
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-base">Node.js Expert</span>
                </div>
                <div className="absolute -bottom-4 -right-4 sm:bottom-10 sm:-right-4 lg:right-0 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xl animate-float [animation-delay:2s] z-20 flex items-center gap-2 sm:gap-3 scale-75 sm:scale-100 origin-bottom-right">
                    <i className="fas fa-server text-sky-600 dark:text-sky-500 text-lg sm:text-xl"></i>
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-base">Scalable Systems</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;