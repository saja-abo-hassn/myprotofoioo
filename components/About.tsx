import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const About: React.FC = () => {
  const { t } = useLocalization();

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <header className="mb-20">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 text-glow">Engineering Core.</h2>
          <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-sm">Dedicated to performance</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Bio Card */}
          <div className="bento-box p-10 md:col-span-8 flex flex-col justify-center">
             <i className="fas fa-microchip text-sky-500 text-3xl mb-8"></i>
             <p className="text-2xl sm:text-3xl font-medium text-slate-800 dark:text-white leading-snug mb-8">
               {t.ABOUT.bio}
             </p>
             <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 bg-slate-900/5 dark:bg-white/5 rounded-xl border border-slate-900/10 dark:border-white/10 text-xs font-black uppercase tracking-widest text-slate-600 dark:text-white/60">Node.js</div>
                <div className="px-4 py-2 bg-slate-900/5 dark:bg-white/5 rounded-xl border border-slate-900/10 dark:border-white/10 text-xs font-black uppercase tracking-widest text-slate-600 dark:text-white/60">TypeScript</div>
                <div className="px-4 py-2 bg-slate-900/5 dark:bg-white/5 rounded-xl border border-slate-900/10 dark:border-white/10 text-xs font-black uppercase tracking-widest text-slate-600 dark:text-white/60">PostgreSQL</div>
             </div>
          </div>

          {/* Stats Card - Experience */}
          <div className="bento-box p-10 md:col-span-4 bg-gradient-to-br from-sky-500 to-teal-500 text-white flex flex-col justify-between group overflow-hidden relative border-none">
             <div className="relative z-10">
                <h4 className="text-sm font-black uppercase tracking-widest mb-2 opacity-70">Experience</h4>
                <p className="text-7xl font-black mb-1 group-hover:scale-110 transition-transform duration-500">3</p>
                <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Years of Production</p>
             </div>
             <i className="fas fa-server text-white/10 text-[120px] absolute -bottom-6 -right-6 rotate-12 transition-transform group-hover:rotate-0 duration-700"></i>
          </div>

          {/* LinkedIn Influence Stats Card */}
          <div className="bento-box p-10 md:col-span-4 flex flex-col justify-center group overflow-hidden relative dark:bg-slate-900">
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                   <i className="fab fa-linkedin text-3xl text-sky-500"></i>
                   <span className="px-3 py-1 bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 text-[10px] font-black uppercase rounded-full border border-sky-500/30">Top 20 JS Contributor</span>
                </div>
                <p className="text-6xl font-black mb-1 text-slate-900 dark:text-white">5K+</p>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Followers & Growing</p>
             </div>
          </div>

          {/* Skills Grid */}
          {t.SKILLS_DATA.skills.map((skill, idx) => (
            <div key={idx} className={`bento-box p-8 md:col-span-4 hover:bg-slate-900/5 dark:hover:bg-white/[0.03]`}>
               <h4 className="text-sky-600 dark:text-sky-400 font-black text-xs uppercase tracking-widest mb-6">{skill.category}</h4>
               <ul className="space-y-3">
                 {skill.items.map(item => (
                   <li key={item} className="text-slate-700 dark:text-white/80 font-bold text-sm flex items-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-slate-900/20 dark:bg-white/20"></span>
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
          ))}

          {/* Large Mentorship Promo */}
          <div className="bento-box p-10 md:col-span-12 flex flex-col md:flex-row items-center justify-between gap-10 dark:bg-slate-950 border-slate-900/5 dark:border-white/5">
             <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Sharing Knowledge, Scaling Impact.</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium text-lg leading-relaxed max-w-2xl">
                  {t.MENTORSHIP.description2}
                </p>
             </div>
             <a href="https://calendly.com/izzedeenalfarra123/30min" className="btn-elite btn-elite-primary min-w-[240px] justify-center">
                <span>Book A Coffee Chat</span>
             </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;