import React, { useEffect, useRef, useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const About: React.FC = () => {
  const { t } = useLocalization();
  const skillsRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'TypeScript', icon: 'TS', gradient: 'from-rose-500 to-pink-600', shadow: 'shadow-rose-500/20', textColor: 'text-white' },
        { name: 'JavaScript', icon: 'JS', gradient: 'from-yellow-400 to-yellow-500', shadow: 'shadow-yellow-500/20', textColor: 'text-slate-900' },
        { name: 'C++', icon: 'C++', gradient: 'from-indigo-500 to-indigo-700', shadow: 'shadow-indigo-500/20', textColor: 'text-white' },
      ]
    },
    {
      title: 'Core Web Technologies',
      skills: [
        { name: 'HTML5', icon: 'fab fa-html5', isIcon: true, gradient: 'from-orange-500 to-orange-600', shadow: 'shadow-orange-500/20' },
        { name: 'CSS3', icon: 'fab fa-css3-alt', isIcon: true, gradient: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-500/20' },
      ]
    },
    {
      title: 'Frameworks',
      skills: [
        { name: 'React.js', icon: 'fab fa-react', isIcon: true, gradient: 'from-rose-400 to-pink-600', shadow: 'shadow-rose-500/20' },
        { name: 'Next.js', icon: 'N', gradient: 'from-slate-800 to-slate-900', shadow: 'shadow-slate-500/20', textColor: 'text-white', border: true },
        { name: 'MUI', icon: 'MUI', gradient: 'from-rose-500 to-pink-700', shadow: 'shadow-rose-500/20', textColor: 'text-white' },
        { name: 'Bootstrap', icon: 'fab fa-bootstrap', isIcon: true, gradient: 'from-purple-500 to-purple-700', shadow: 'shadow-purple-500/20' },
        { name: 'Tailwind', icon: 'TW', gradient: 'from-teal-400 to-cyan-500', shadow: 'shadow-teal-500/20', textColor: 'text-white' },
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', icon: 'fab fa-git-alt', isIcon: true, gradient: 'from-orange-600 to-red-600', shadow: 'shadow-orange-500/20' },
        { name: 'GitHub', icon: 'fab fa-github', isIcon: true, gradient: 'from-slate-700 to-slate-900', shadow: 'shadow-slate-500/20', border: true },
        { name: 'VS Code', icon: 'fab fa-microsoft', isIcon: true, gradient: 'from-rose-500 to-pink-600', shadow: 'shadow-rose-500/20' },
        { name: 'Vite', icon: 'V', gradient: 'from-amber-400 to-purple-500', shadow: 'shadow-amber-500/20', textColor: 'text-white' },
        { name: 'Firebase', icon: 'fas fa-fire', isIcon: true, gradient: 'from-amber-400 to-amber-600', shadow: 'shadow-amber-500/20' },
      ]
    },
    {
      title: 'AI Assisted Development',
      skills: [
        { name: 'Claude', icon: 'C', gradient: 'from-amber-200 to-amber-100', shadow: 'shadow-amber-300/20', textColor: 'text-slate-900' },
        { name: 'v0.dev', icon: 'v0', gradient: 'from-slate-900 to-slate-800', shadow: 'shadow-slate-500/20', textColor: 'text-white', border: true },
        { name: 'Gemini', icon: 'fas fa-star', isIcon: true, gradient: 'from-blue-400 via-purple-400 to-rose-400', shadow: 'shadow-purple-500/20' },
        { name: 'Box AI', icon: 'fas fa-cube', isIcon: true, gradient: 'from-blue-500 to-blue-700', shadow: 'shadow-blue-500/20' },
        { name: 'Antigravity', icon: 'fab fa-microsoft', isIcon: true, gradient: 'from-purple-600 to-purple-700', shadow: 'shadow-purple-500/20' },
      ]
    },
  ];

  return (
    <section id="about" className="py-40 relative">
      <div className="container mx-auto px-6">
        <header className="mb-24">
          <h2 className="text-5xl sm:text-8xl font-black text-white tracking-tighter mb-6 text-glow">The Core Stack.</h2>
          <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-xs">High Concurrency Architecture</p>
        </header>

        {/* Bio & Experience Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-32">
          {/* Bio Bento */}
          <div className="bento-box p-12 md:col-span-8 flex flex-col justify-center min-h-[400px]">
             <i className="fas fa-code-branch text-rose-300 text-4xl mb-10 transition-colors"></i>
             <p className="text-3xl sm:text-4xl font-medium text-white leading-tight tracking-tight">
               Frontend Engineer with 3 years of production experience building scalable, high-performance web applications. Expert in modern architecture and performance optimization, with a deep focus on crafting seamless user experiences. I leverage cutting-edge AI tools to streamline development workflows and deliver innovative solutions.
             </p>
          </div>

          {/* Experience Bento */}
          <div className="bento-box p-12 md:col-span-4 typescriptreact
bg-gradient-to-br from-pink-300 to-pink-200 to-amber-100 text-slate-900 flex flex-col justify-between group overflow-hidden relative border-none shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)]">
             <div className="relative z-10">
                <h4 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-70">Experience</h4>
                <p className="text-[10rem] font-black leading-none group-hover:scale-110 transition-transform duration-700">3</p>
                <p className="text-lg font-bold uppercase tracking-widest">Years of Production</p>
             </div>
             <i className="fas fa-terminal text-slate-900/10 text-[180px] absolute -bottom-10 -right-10 rotate-12 transition-transform group-hover:rotate-0 duration-700"></i>
          </div>
        </div>

        {/* Skills Section with Animation - التعديل هنا للتوسيط */}
        <div className="flex justify-center">
          <div 
            ref={skillsRef} 
            className="w-full max-w-7xl flex flex-wrap justify-center gap-8"
          >
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                // استخدمنا w-full للموبايل، و md:w-[calc(50%-1rem)] للتابلت، و lg:w-[calc(33.33%-2rem)] للشاشات الكبيرة
                className={`bento-box p-8 hover:scale-[1.02] transition-all duration-700 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-2rem)] ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${categoryIndex * 150}ms` }}
              >
                <h4 className="text-rose-300 font-black text-[10px] uppercase tracking-[0.3em] mb-8">{category.title}</h4>
                <div className="flex flex-wrap gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill.name}
                      className={`group/item flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 ${
                        isVisible 
                          ? 'opacity-100 scale-100' 
                          : 'opacity-0 scale-75'
                      }`}
style={{ 
  transitionDelay: `${categoryIndex * 150 + skillIndex * 100}ms`
}}
                    >
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.gradient} flex items-center justify-center shadow-lg ${skill.shadow} group-hover/item:shadow-xl group-hover/item:scale-110 transition-all duration-300 ${skill.border ? 'border border-white/10' : ''}`}>
                        {skill.isIcon ? (
                          <i className={`${skill.icon} text-white text-2xl`}></i>
                        ) : (
                          <span className={`${skill.textColor || 'text-white'} font-black text-sm`}>{skill.icon}</span>
                        )}
                      </div>
                      <span className="text-white/70 text-xs font-bold group-hover/item:text-white transition-colors">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;