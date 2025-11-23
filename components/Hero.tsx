
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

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
    <section id="home" className="min-h-screen flex items-center justify-center text-center py-20 section-animate relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
            {/* Animated Profile Image Container */}
            <div className="relative group mb-8 animate-float">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-sky-500 to-teal-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl bg-slate-900">
                  <img 
                    src="https://res.cloudinary.com/da7it6zox/image/upload/w_448,h_448,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png"
                    srcSet="https://res.cloudinary.com/da7it6zox/image/upload/w_384,h_384,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png 384w, https://res.cloudinary.com/da7it6zox/image/upload/w_448,h_448,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png 448w"
                    sizes="(max-width: 767px) 192px, 224px"
                    alt="Profile photo of Izzedeen Alfarra, Backend Developer." 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    width="224"
                    height="224"
                    loading="eager"
                    fetchPriority="high"
                  />
              </div>
            </div>

            <p className="text-lg sm:text-xl md:text-2xl text-sky-400 font-medium tracking-wide mb-3 uppercase">{t.HERO.greeting}</p>
            <h1 className="text-[2.75rem] leading-tight sm:text-6xl md:text-7xl font-extrabold text-slate-50 mb-4 drop-shadow-lg">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400">{t.HERO.name}</span>
            </h1>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-300 mb-8 max-w-2xl leading-relaxed">
              {t.HERO.title}
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  scrollToSection('about');
                }}
                className="bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-3.5 px-8 rounded-full hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20 ring-1 ring-white/20"
              >
                {t.HERO.aboutButton}
              </button>
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  scrollToSection('contact');
                }}
                className="bg-slate-800/50 backdrop-blur-sm text-slate-100 font-bold py-3.5 px-8 rounded-full border border-white/10 hover:bg-slate-700/50 hover:border-white/30 transition-all duration-300 transform hover:scale-105"
              >
                {t.HERO.contactButton}
              </button>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                <div className="w-[30px] h-[50px] border-2 border-slate-400 rounded-full flex justify-center p-1">
                    <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-scroll"></div>
                </div>
            </div>
          </div>
      </div>
    </section>
  );
};

export default Hero;
