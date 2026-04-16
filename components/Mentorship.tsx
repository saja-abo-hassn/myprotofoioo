import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Mentorship: React.FC = () => {
  const { language, t } = useLocalization();
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <section id="experience" className="py-40 relative section-animate">
      <div className="container mx-auto px-6">
        <header className="mb-16">
          <h2 className="text-5xl sm:text-8xl font-black text-white tracking-tighter mb-6 text-glow">
            {t.NAV_LINKS.experience}.
          </h2>
          <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-xs">
            {language === 'ar' ? 'الرحلة المهنية' : 'Professional Journey'}
          </p>
        </header>

        <div className="max-w-4xl mx-auto space-y-4">
          {t.EXPERIENCE_DATA.map((exp, idx) => (
            <div
              key={exp.id || `exp-${idx}`}
              className={`bento-box px-6 transition-all duration-300 ${openItem === exp.id ? 'bg-white/[0.08]' : ''}`}
            >
              <button
                onClick={() => toggle(exp.id!)}
                className="w-full py-6 group"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20 group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <i className="fas fa-briefcase text-white"></i>
                  </div>
                  <div className={`flex-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <h3 className="text-xl font-bold text-white group-hover:text-pink-300 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-slate-400">{exp.company}</p>
                  </div>
                  <span className="hidden sm:block px-4 py-2 bg-pink-500/10 text-pink-300 rounded-full text-sm font-semibold border border-pink-500/20 shrink-0">
                    {exp.date}
                  </span>
                  <i className={`fas fa-chevron-down text-slate-400 transition-transform duration-300 shrink-0 ${openItem === exp.id ? 'rotate-180' : ''}`}></i>
                </div>
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${openItem === exp.id ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                <ul className={`space-y-3 ${language === 'ar' ? 'pr-4 sm:pr-16 border-r-2 border-pink-400/20' : 'pl-4 sm:pl-16 border-l-2 border-pink-400/20'}`}>
                  {exp.description.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-pink-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mentorship;