import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Hero: React.FC = () => {
  const { t } = useLocalization();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
           <div className="md:w-3/5 text-center md:text-start">
            <p className="text-xl md:text-2xl text-slate-400 mb-2 animate-fade-in-down">{t.HERO.greeting}</p>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-50 mb-3 animate-fade-in-down delay-200">
              <span className="text-sky-400">{t.HERO.name}</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mb-8 animate-fade-in-down delay-400">
              {t.HERO.title}
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-up delay-600">
              <button
                onClick={() => scrollToSection('about')}
                className="bg-sky-500 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-sky-500/20"
              >
                {t.HERO.aboutButton}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-transparent text-sky-500 font-bold py-3 px-8 rounded-full border-2 border-sky-500 hover:bg-sky-500 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                {t.HERO.contactButton}
              </button>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-cesnter animate-fade-in delay-500">
             <div className="relative group">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-slate-700 shadow-2xl">
                  <img src="https://res.cloudinary.com/da7it6zox/image/upload/v1760084773/About_rfbodp.jpg" alt="Izzedeen Alfarra Profile" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;