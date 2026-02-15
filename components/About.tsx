import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const About: React.FC = () => {
  const { t } = useLocalization();

  return (
    <section id="about" className="py-40 relative">
      <div className="container mx-auto px-6">
        <header className="mb-24">
          <h2 className="text-5xl sm:text-8xl font-black text-white tracking-tighter mb-6 text-glow">The Core Stack.</h2>
          <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-xs">High Concurrency Architecture</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Bio Bento */}
          <div className="bento-box p-12 md:col-span-8 flex flex-col justify-center min-h-[400px]">
             <i className="fas fa-code-branch text-sky-500 text-4xl mb-10 transition-colors"></i>
             <p className="text-3xl sm:text-4xl font-medium text-white leading-tight mb-10 tracking-tight">
               {t.ABOUT.bio}
             </p>
             <div className="flex flex-wrap gap-4">
                {["Nest.js", "TypeScript", "PostgreSQL", "Next.js"].map(skill => (
                  <div key={skill} className="px-5 py-2.5 bg-white/5 rounded-2xl border border-white/5 text-[10px] font-black uppercase tracking-widest text-white/50 hover:text-white transition-all cursor-default">
                    {skill}
                  </div>
                ))}
             </div>
          </div>

          {/* Experience Bento */}
          <div className="bento-box p-12 md:col-span-4 bg-gradient-to-br from-sky-500 to-teal-500 text-white flex flex-col justify-between group overflow-hidden relative border-none shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)]">
             <div className="relative z-10">
                <h4 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-70">Experience</h4>
                <p className="text-[10rem] font-black leading-none group-hover:scale-110 transition-transform duration-700">3</p>
                <p className="text-lg font-bold uppercase tracking-widest">Years of Production</p>
             </div>
             <i className="fas fa-terminal text-white/10 text-[180px] absolute -bottom-10 -right-10 rotate-12 transition-transform group-hover:rotate-0 duration-700"></i>
          </div>

          {/* Influence Bento */}
          <div className="bento-box p-12 md:col-span-4 flex flex-col justify-center group relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                   <i className="fab fa-linkedin text-4xl text-sky-500 transition-colors"></i>
                   <span className="px-4 py-1.5 bg-sky-500/10 text-sky-400 text-[10px] font-black uppercase rounded-full border border-sky-500/20">Top 20 JS Creator</span>
                </div>
                <p className="text-7xl font-black mb-2 text-white">5,000+</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Tech Community</p>
             </div>
          </div>

          {/* Skill Bento */}
          {t.SKILLS_DATA.skills.map((skill, idx) => (
            <div key={idx} className="bento-box p-10 md:col-span-4 hover:scale-[1.02] group">
               <h4 className="text-sky-400 font-black text-[10px] uppercase tracking-[0.3em] mb-8 transition-colors">{skill.category}</h4>
               <ul className="space-y-4">
                 {skill.items.map(item => (
                   <li key={item} className="text-white/60 group-hover:text-white font-bold text-sm flex items-center gap-4 transition-colors">
                     <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-sky-500 transition-all"></span>
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
          ))}

          {/* Mentorship Bento */}
          <div className="bento-box p-12 md:col-span-12 flex flex-col md:flex-row items-center justify-between gap-12 border-white/10">
             <div className="flex-1 text-center md:text-left">
                <h3 className="text-4xl font-black text-white mb-6 tracking-tighter">Strategic Growth & Systems.</h3>
                <p className="text-slate-400 font-medium text-xl leading-relaxed max-w-3xl">
                  {t.MENTORSHIP.description2}
                </p>
             </div>
             <a href="https://calendly.com/izzedeenalfarra123/30min" className="btn-elite btn-primary py-6 px-12 text-sm shadow-xl min-w-[280px] justify-center">
                <span>Book Coffee Session</span>
             </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;