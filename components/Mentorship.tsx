import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Mentorship: React.FC = () => {
  const { t } = useLocalization();

  return (
    <section id="mentorship" className="py-24 section-animate">
      <div className="container mx-auto px-6">
        <div className="glass-card overflow-hidden rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-xl">
          <div className="flex flex-col lg:flex-row">
            
            {/* Image/Visual Side */}
            <div className="lg:w-2/5 relative h-80 lg:h-auto overflow-hidden">
                <img 
                  src="https://res.cloudinary.com/dum7hf1zx/image/upload/v1771148707/1741818793235_mxa1bt.jpg" 
                  alt="Professional Coffee Chat" 
                  className="w-full h-full object-cover grayscale opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent flex items-center p-12">
                   <div className="space-y-4">
                      <div className="w-16 h-1 bg-sky-500"></div>
                      <h3 className="text-4xl font-black text-white leading-tight">
                         Growth <br/> & Influence <br/> Strategy
                      </h3>
                   </div>
                </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-3/5 p-10 lg:p-20 flex flex-col justify-center bg-white/40 dark:bg-transparent">
              <div className="flex items-center gap-4 mb-8">
                 <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                    {t.MENTORSHIP.title}
                 </h2>
                 <span className="hidden sm:block h-px flex-1 bg-slate-200 dark:bg-white/10"></span>
              </div>
              
              <div className="space-y-6 text-lg text-slate-700 dark:text-slate-400 font-medium leading-relaxed">
                <p>{t.MENTORSHIP.description1}</p>
                <p>{t.MENTORSHIP.description2}</p>
              </div>

              <div className="mt-12 flex flex-wrap gap-4">
                 <div className="flex items-center gap-3 px-5 py-3 bg-slate-900/5 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
                    <i className="fas fa-chart-line text-sky-500"></i>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">LinkedIn Branding</span>
                 </div>
                 <div className="flex items-center gap-3 px-5 py-3 bg-slate-900/5 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
                    <i className="fas fa-code text-teal-500"></i>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Backend Mastery</span>
                 </div>
                 <div className="flex items-center gap-3 px-5 py-3 bg-slate-900/5 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
                    <i className="fas fa-briefcase text-indigo-500"></i>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Career Mentorship</span>
                 </div>
              </div>

              <div className="mt-14 flex flex-col sm:flex-row items-center gap-8">
                <a 
                  href="https://calendly.com/izzedeenalfarra123/30min" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-4 px-10 py-5 bg-gradient-to-r from-sky-500 to-teal-500 text-white font-black rounded-2xl shadow-2xl hover:scale-105 transition-all group"
                >
                  <span>{t.HERO.bookMeeting}</span>
                  <i className="fas fa-coffee text-sm group-hover:rotate-12 transition-transform"></i>
                </a>
                <div className="flex items-center gap-4 text-slate-500 dark:text-slate-500">
                   <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-300"></div>
                      <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-400"></div>
                      <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-500"></div>
                   </div>
                   <span className="text-xs font-black uppercase tracking-widest">Join 100+ Sessions</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Mentorship;