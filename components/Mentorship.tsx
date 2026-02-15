import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Mentorship: React.FC = () => {
  const { t } = useLocalization();

  return (
    <section id="mentorship" className="py-24 section-animate">
      <div className="container mx-auto px-6">
        <div className="glass-card overflow-hidden rounded-[2.5rem] border border-white/5 shadow-2xl transition-all hover:shadow-sky-500/10">
          <div className="flex flex-col lg:flex-row">
            
            {/* Image/Visual Side */}
            <div className="lg:w-2/5 relative h-80 lg:h-auto overflow-hidden">
                <img 
                  src="https://res.cloudinary.com/dum7hf1zx/image/upload/v1771148707/1741818793235_mxa1bt.jpg" 
                  alt="Professional Coffee Chat" 
                  className="w-full h-full object-cover grayscale opacity-60 hover:scale-110 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent flex items-center p-12">
                   <div className="space-y-4">
                      <div className="w-16 h-1 bg-sky-500 transition-colors"></div>
                      <h3 className="text-4xl font-black text-white leading-tight tracking-tighter">
                         Growth <br/> & Influence <br/> Strategy
                      </h3>
                   </div>
                </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-3/5 p-10 lg:p-20 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-8">
                 <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tighter">
                    {t.MENTORSHIP.title}
                 </h2>
                 <span className="hidden sm:block h-px flex-1 bg-white/10"></span>
              </div>
              
              <div className="space-y-6 text-lg text-slate-400 font-medium leading-relaxed">
                <p>{t.MENTORSHIP.description1}</p>
                <p>{t.MENTORSHIP.description2}</p>
              </div>

              <div className="mt-12 flex flex-wrap gap-4">
                 <div className="flex items-center gap-3 px-5 py-3 bg-white/5 rounded-2xl border border-white/10 hover:border-sky-500/50 transition-colors">
                    <i className="fas fa-chart-line text-sky-500 transition-colors"></i>
                    <span className="text-sm font-black text-slate-300">LinkedIn Branding</span>
                 </div>
                 <div className="flex items-center gap-3 px-5 py-3 bg-white/5 rounded-2xl border border-white/10 hover:border-sky-500/50 transition-colors">
                    <i className="fas fa-code text-teal-500 transition-colors"></i>
                    <span className="text-sm font-black text-slate-300">Backend Mastery</span>
                 </div>
                 <div className="flex items-center gap-3 px-5 py-3 bg-white/5 rounded-2xl border border-white/10 hover:border-sky-500/50 transition-colors">
                    <i className="fas fa-briefcase text-indigo-500 transition-colors"></i>
                    <span className="text-sm font-black text-slate-300">Career Mentorship</span>
                 </div>
              </div>

              <div className="mt-14 flex flex-col sm:flex-row items-center gap-8">
                <a 
                  href="https://calendly.com/izzedeenalfarra123/30min" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-4 px-10 py-5 bg-gradient-to-r from-sky-500 to-teal-500 text-white font-black rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all group"
                >
                  <span>{t.HERO.bookMeeting}</span>
                  <i className="fas fa-coffee text-sm group-hover:rotate-12 transition-transform"></i>
                </a>
                <div className="flex items-center gap-4 text-slate-500">
                   <div className="flex -space-x-3">
                      <div className="w-9 h-9 rounded-full border-2 border-slate-900 bg-slate-700 shadow-xl"></div>
                      <div className="w-9 h-9 rounded-full border-2 border-slate-900 bg-slate-600 shadow-xl"></div>
                      <div className="w-9 h-9 rounded-full border-2 border-slate-900 bg-slate-500 shadow-xl"></div>
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.2em]">Join 100+ Sessions</span>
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