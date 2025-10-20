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
    <section id="home" className="min-h-screen flex items-center justify-center text-center py-20 section-animate">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="relative group mb-8">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-sky-500 to-teal-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl bg-slate-900">
                  <img 
                    src="https://res.cloudinary.com/da7it6zox/image/upload/w_448,h_448,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png"
                    srcSet="https://res.cloudinary.com/da7it6zox/image/upload/w_384,h_384,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png 384w, https://res.cloudinary.com/da7it6zox/image/upload/w_448,h_448,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png 448w"
                    sizes="(max-width: 767px) 192px, 224px"
                    alt="Izzedeen Alfarra Profile" 
                    className="w-full h-full object-cover" 
                    width="224"
                    height="224"
                    loading="eager"
                    fetchPriority="high"
                  />
              </div>
            </div>

            <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-2">{t.HERO.greeting}</p>
            <h1 className="text-[2.75rem] leading-tight sm:text-6xl md:text-7xl font-extrabold text-slate-50 mb-3">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-teal-500">{t.HERO.name}</span>
            </h1>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-300 mb-8 max-w-2xl h-24 flex items-center justify-center">
              <TypingAnimator text={t.HERO.title} />
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  scrollToSection('about');
                }}
                className="bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-3 px-8 rounded-full hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20"
              >
                {t.HERO.aboutButton}
              </button>
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  scrollToSection('contact');
                }}
                className="bg-white/5 text-slate-100 font-bold py-3 px-8 rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
              >
                {t.HERO.contactButton}
              </button>
            </div>
          </div>
      </div>
    </section>
  );
};

export default Hero;