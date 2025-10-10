import React from 'react';
import { PROJECTS_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-4xl font-bold text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-sky-500 rounded-full"></span>
  </h2>
);

const TechIcon: React.FC<{ tech: string }> = ({ tech }) => {
    // A simple mapping for demonstration. In a real app, this could be more sophisticated.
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
  }> = ({ title, description, technologies, link }) => {
  const { t } = useLocalization();
  const isGitHubLink = link && link.includes('github.com');
  
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg hover:shadow-sky-400/10 hover:border-sky-600">
      <div>
        <h3 className="text-xl font-bold text-slate-100 mb-3">{title}</h3>
        <p className="text-slate-300 mb-4 text-sm leading-relaxed">{description}</p>
        <div className="flex flex-wrap items-center gap-4 mb-4">
          {technologies.map(tech => (
             <div key={tech} className="flex items-center gap-2 bg-slate-700 px-3 py-1 rounded-full text-xs">
                <TechIcon tech={tech} />
                <span className="font-mono text-slate-300">{tech}</span>
             </div>
          ))}
        </div>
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
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.PROJECTS.title} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {localizedProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;