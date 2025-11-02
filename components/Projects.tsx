import React, { useRef, MouseEvent, useState, useEffect } from 'react';
import { PROJECTS_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></span>
  </h2>
);

const TechIcon: React.FC<{ tech: string }> = ({ tech }) => {
    const iconMap: { [key: string]: string } = {
        'node.js': 'fab fa-node-js',
        'express.js': 'fas fa-server',
        'nest.js': 'fas fa-cubes',
        'mongodb': 'fas fa-leaf',
        'postgresql': 'fas fa-database',
        'typescript': 'fas fa-code',
        'docker': 'fab fa-docker',
        'aws': 'fab fa-aws',
        'react.js': 'fab fa-react',
        'git': 'fab fa-git-alt',
        'linux vps': 'fab fa-linux',
        'pm2': 'fas fa-bolt',
    };
    const iconClass = iconMap[tech.toLowerCase()] || 'fas fa-microchip';
    return <i className={`${iconClass} text-sky-400`} title={tech}></i>;
};

const ProjectCard: React.FC<{
    title: string;
    description:string;
    technologies: string[];
    link?: string;
    previewImage?: string;
  }> = ({ title, description, technologies, link, previewImage }) => {
  const { t } = useLocalization();
  const [isIframeActive, setIsIframeActive] = useState(false);
  const isGitHubLink = link && link.includes('github.com');
  const hasLivePreview = link && !isGitHubLink;
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    setIsDesktop(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || !cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width/2);
    const y = (e.clientY - top - height / 2) / (height/2);
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    if (!isDesktop || !cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale3d(1, 1, 1)';
  };
  
  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card flex flex-col transition-all duration-300 ease-out h-full overflow-hidden" 
      style={{ transformStyle: 'preserve-3d' }}>
      
      {hasLivePreview ? (
        <div className="relative" style={{ transform: 'translateZ(30px)' }}>
          <div className="w-full p-2 bg-slate-900/40 border-b border-slate-700/50">
            <div className="aspect-video w-full rounded-md overflow-hidden bg-slate-950 shadow-inner relative">
              <iframe
                src={link}
                title={title}
                className="w-full h-full"
                loading="lazy"
                frameBorder="0"
                style={{ pointerEvents: isIframeActive ? 'auto' : 'none' }}
              />
              {!isIframeActive && (
                <div 
                  onClick={() => setIsIframeActive(true)}
                  className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity duration-300 group"
                  aria-label={`Interact with ${title} preview`}
                >
                  <div className="text-center p-4">
                    <i className="fas fa-hand-pointer text-4xl text-white mb-2 transform transition-transform duration-300 group-hover:scale-110"></i>
                    <p className="text-white font-semibold">{t.PROJECTS.interactPreview}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : previewImage && (
        <div className="relative" style={{ transform: 'translateZ(30px)' }}>
          <div className="w-full p-2 bg-slate-900/40 border-b border-slate-700/50">
            <div className="aspect-video w-full rounded-md overflow-hidden bg-slate-950 shadow-inner">
              <img src={previewImage} alt={`${title} preview`} className="w-full h-full object-cover object-top" loading="lazy" decoding="async"/>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-100 mb-3">{title}</h3>
        <p className="text-slate-300 mb-4 text-sm leading-relaxed flex-grow">{description}</p>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {technologies.map(tech => (
             <div key={tech} className="flex items-center gap-2 bg-slate-900/50 px-3 py-1 rounded-full text-xs border border-slate-700">
                <TechIcon tech={tech} />
                <span className="font-mono text-slate-300">{tech}</span>
             </div>
          ))}
        </div>
        <div className="mt-auto pt-4">
            {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-sky-400 font-semibold hover:text-sky-300 transition-colors duration-300 group inline-flex items-center">
                {isGitHubLink ? t.PROJECTS.viewOnGithub : t.PROJECTS.viewProject}
                <i className={`ms-2 transition-transform transform group-hover:translate-x-1 ${isGitHubLink ? 'fab fa-github' : 'fas fa-external-link-alt'}`}></i>
            </a>
            )}
        </div>
      </div>
    </div>
  );
};


const Projects: React.FC = () => {
  const { t } = useLocalization();
  
  const localizedProjects = PROJECTS_DATA.map(p => {
      const translated = t.PROJECTS_DATA.find(t => t.id === p.id);
      return {
          ...p,
          title: translated?.title || '',
          description: translated?.description || '',
      };
  });

  return (
    <section id="projects" className="py-24 section-animate">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.PROJECTS.title} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {localizedProjects.map((project) => (
            <ProjectCard 
              key={project.id}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              link={project.link}
              previewImage={project.previewImage}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;