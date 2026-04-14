import React, { useState, useEffect, useRef } from 'react';
import { PROJECTS_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const Projects: React.FC = () => {
  const { t } = useLocalization();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const localizedProjects = PROJECTS_DATA.map(p => {
    const translated = t.PROJECTS_DATA?.find(item => item.id === p.id);
    return {
      ...p,
      title: translated?.title || p.id,
      description: translated?.description || '',
    };
  });

  return (
    <section id="projects" className="py-40 relative" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <header className="mb-24">
          <h2 className="text-5xl sm:text-8xl font-black text-white tracking-tighter mb-6 text-glow">Selected Work.</h2>
          <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-xs">Production-Grade Architecture</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {localizedProjects.map((project, idx) => (
            <div 
              key={project.id}
              className={`group relative overflow-hidden rounded-3xl transition-all duration-700 cursor-pointer h-[500px] ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={project.previewImage} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors duration-700"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-8">
                {/* Top Section - Link Button */}
                {project.link && (
                  <div className="flex justify-end">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-rose-500 hover:border-rose-500 hover:scale-125 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(244,63,94,0.5)]"
                    >
                      <i className="fas fa-arrow-up-right text-lg"></i>
                    </a>
                  </div>
                )}

                {/* Bottom Section */}
                <div className="space-y-4">
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map(tech => (
                      <span 
                        key={tech} 
                        className="px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[11px] font-bold uppercase tracking-wide text-rose-300 hover:bg-rose-500/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-[11px] font-bold uppercase tracking-wide text-slate-400">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <div>
                    <h3 className="text-3xl font-black text-white group-hover:text-rose-300 transition-colors duration-300 capitalize">
                      {project.title}
                    </h3>
                    {project.description && (
                      <p className="text-slate-300 text-sm font-medium mt-2 line-clamp-2">
                        {project.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Hover Effect Gradient */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;