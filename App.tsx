import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-50 leading-relaxed selection:bg-sky-500/30 selection:text-white">
      <Header />
      <main className="container mx-auto px-6">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <AIChatWidget />
    </div>
  );
};

export default App;