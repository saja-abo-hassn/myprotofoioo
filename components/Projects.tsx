import React from 'react';
import { PROJECTS_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const Projects: React.FC = () => {
  const { t } = useLocalization();

  const localizedProjects = PROJECTS_DATA.map(p => {
    const translated = t.PROJECTS_DATA?.find(item => item.id === p.id);
    return {
      ...p,
      title: translated?.title || p.id,
      description: translated?.description || '',
    };
  });

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter mb-4 text-glow">Selected Architecture.</h2>
          <p className="text-slate-400 text-lg font-medium">Scalable. Distributed. Performant.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {localizedProjects.map((project, idx) => (
            <div 
              key={project.id} 
              className={`bento-box group flex flex-col p-8 md:col-span-${idx % 3 === 0 ? '7' : '5'} min-h-[400px] border border-white/5 hover:border-sky-500/30`}
            >
              <div className="flex justify-between items-start mb-10">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map(tech => (
                    <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-sky-500 hover:scale-110 transition-all">
                    <i className="fas fa-arrow-up-right-from-square text-xs"></i>
                  </a>
                )}
              </div>

              <div className="mt-auto">
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-sky-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 font-medium leading-relaxed max-w-sm">{project.description}</p>
              </div>

              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                 <i className="fas fa-code-branch text-[120px]"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;