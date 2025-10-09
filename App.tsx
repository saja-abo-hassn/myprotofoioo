
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';

const App: React.FC = () => {
  return (
    <div className="bg-[#0d1117] text-[#c9d1d9] font-sans leading-relaxed selection:bg-[#30a8f2] selection:text-white">
      <div className="fixed top-0 left-0 w-full h-full z-[-1]">
        <div className="absolute top-[10%] left-[10%] w-48 h-48 bg-[#30a8f2]/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute top-[50%] right-[10%] w-64 h-64 bg-[#30a8f2]/10 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-[20%] left-[25%] w-32 h-32 bg-[#30a8f2]/5 rounded-full filter blur-3xl animate-pulse delay-2000"></div>
      </div>
      
      <Header />
      <main className="container mx-auto px-6">
        <Hero />
        <About />
        <Contact />
      </main>
      <Footer />
      <AIChatWidget />
    </div>
  );
};

export default App;
