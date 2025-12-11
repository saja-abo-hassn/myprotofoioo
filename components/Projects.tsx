import React, { useRef, MouseEvent, useState, useEffect } from 'react';
import { PROJECTS_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-12 text-center relative">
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
    return <i className={`${iconClass} text-sky-500 dark:text-sky-400`} title={tech}></i>;
};

const ProjectCard: React.FC<{
    id: string;
    title: string;
    description:string;
    technologies: string[];
    link?: string;
    previewImage?: string;
  }> = ({ id, title, description, technologies, link, previewImage }) => {
  const { t } = useLocalization();
  const isGitHubLink = link && link.includes('github.com');
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [copySuccess, setCopySuccess] = useState('');
  const [isSharing, setIsSharing] = useState(false);
  const [imgError, setImgError] = useState(false);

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
  
  const handleShare = async () => {
    if (isSharing) return;

    const shareUrl = `https://itsizzedeen.netlify.app/#project-${id}`;
    const shareData = {
        title: title,
        url: shareUrl,
    };
    
    setIsSharing(true);

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err: any) {
            if (err.name !== 'AbortError') {
              console.error("Error sharing:", err);
            }
        } finally {
            setIsSharing(false);
        }
    } else {
        navigator.clipboard.writeText(shareUrl).then(() => {
            setCopySuccess(t.PROJECTS.linkCopied);
            setTimeout(() => setCopySuccess(''), 2000);
        }, (err) => {
            console.error('Could not copy link: ', err);
        }).finally(() => {
            setIsSharing(false);
        });
    }
  };
  
  return (
    <div 
      id={`project-${id}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card flex flex-col transition-all duration-300 ease-out h-full overflow-hidden group" 
      style={{ transformStyle: 'preserve-3d' }}>
      
      <div className="relative" style={{ transform: 'translateZ(30px)' }}>
          <div className="w-full h-48 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700/50 overflow-hidden relative">
            {previewImage && !imgError ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className="block w-full h-full cursor-pointer">
                   <img 
                      src={previewImage} 
                      alt={`${title} preview`} 
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" 
                      loading="lazy" 
                      decoding="async"
                      onError={() => setImgError(true)}
                   />
                   <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                       <i className="fas fa-external-link-alt text-white text-3xl drop-shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300"></i>
                   </div>
                </a>
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-800 dark:to-slate-900 group-hover:bg-slate-100 dark:group-hover:bg-slate-800 transition-colors duration-300">
                    <i className="fas fa-code-branch text-4xl text-slate-400 dark:text-slate-700 mb-2 group-hover:text-sky-500 transition-colors duration-300"></i>
                    <span className="text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider group-hover:text-slate-600 dark:group-hover:text-slate-300">Project</span>
                </div>
            )}
          </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">{title}</h3>
        <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed flex-grow">{description}</p>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {technologies.map(tech => (
             <div key={tech} className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900/50 px-3 py-1 rounded-full text-xs border border-slate-200 dark:border-slate-700">
                <TechIcon tech={tech} />
                <span className="font-mono text-slate-600 dark:text-slate-300">{tech}</span>
             </div>
          ))}
        </div>
        <div className="mt-auto pt-4 flex items-center justify-between">
            {link && (
              <a href={link} target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 font-semibold hover:text-sky-500 dark:hover:text-sky-300 transition-colors duration-300 group inline-flex items-center">
                  {isGitHubLink ? t.PROJECTS.viewOnGithub : t.PROJECTS.viewProject}
                  <i className={`ms-2 transition-transform transform group-hover:translate-x-1 ${isGitHubLink ? 'fab fa-github' : 'fas fa-external-link-alt'}`}></i>
              </a>
            )}
            <div className="relative">
                <button 
                  onClick={handleShare} 
                  disabled={isSharing}
                  className="text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-300 inline-flex items-center gap-2 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <i className={`fas w-4 text-center ${isSharing ? 'fa-spinner fa-spin' : 'fa-share-alt'}`}></i>
                    {t.PROJECTS.share}
                </button>
                {copySuccess && (
                  <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 rounded-md shadow-lg whitespace-nowrap animate-fade-in-up">
                      {copySuccess}
                  </div>
                )}
            </div>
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
              id={project.id}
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