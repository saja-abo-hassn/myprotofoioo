
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-3/5 text-center md:text-left">
            <p className="text-xl md:text-2xl text-[#8b949e] mb-2 animate-fade-in-down">👋 Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-3 animate-fade-in-down delay-200">
              Izzedeen Alfarra
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#30a8f2] mb-8 animate-fade-in-down delay-400">
              Backend Web Developer | Node.js Specialist
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-up delay-600">
              <button
                onClick={() => scrollToSection('about')}
                className="bg-[#30a8f2] text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105"
              >
                More About Me
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-[#161b22] text-white font-bold py-3 px-8 rounded-full border border-[#21262d] hover:bg-[#21262d] transition-all duration-300 transform hover:scale-105"
              >
                Contact Me
              </button>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center animate-fade-in delay-500">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#30a8f2]/50 shadow-2xl shadow-[#30a8f2]/20 relative group">
                <img src="https://picsum.photos/seed/izzedeen/400/400" alt="Izzedeen Alfarra Profile" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#0d1117]/50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
