
import React, { useState } from 'react';
import { SKILLS_DATA, EXPERIENCE_DATA, EDUCATION_DATA, PROJECTS_DATA } from '../constants';
import type { Experience, Education, Project } from '../types';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-4xl font-bold text-white mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#30a8f2]"></span>
  </h2>
);

const TimelineItem: React.FC<{ item: Experience | Education }> = ({ item }) => (
  <div className="mb-8 pl-8 relative border-l-2 border-[#21262d] before:content-[''] before:absolute before:w-4 before:h-4 before:bg-[#30a8f2] before:rounded-full before:left-[-9px] before:top-1 before:border-2 before:border-[#0d1117]">
    <span className="block text-sm font-semibold text-[#8b949e] mb-2">{item.date}</span>
    <h4 className="text-xl font-bold text-white mb-1">
      {'title' in item ? item.title : item.degree} 
      <span className="text-base font-normal text-[#8b949e]"> - {'company' in item ? item.company : item.institution}</span>
    </h4>
    {Array.isArray(item.description) ? (
      <ul className="list-disc list-inside text-[#c9d1d9] space-y-1">
        {item.description.map((d, i) => <li key={i}>{d}</li>)}
      </ul>
    ) : (
      <p className="text-[#c9d1d9]">{item.description}</p>
    )}
  </div>
);

const ProjectItem: React.FC<{ project: Project }> = ({ project }) => (
  <div className="mb-8 pl-8 relative border-l-2 border-[#21262d] before:content-[''] before:absolute before:w-4 before:h-4 before:bg-[#30a8f2] before:rounded-full before:left-[-9px] before:top-1 before:border-2 before:border-[#0d1117]">
    <h4 className="text-xl font-bold text-white mb-2">{project.title}</h4>
    <p className="text-[#c9d1d9] mb-3">{project.description}</p>
    {project.link && (
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-[#30a8f2] font-semibold hover:underline">
        View on GitHub <i className="fas fa-arrow-up-right-from-square text-xs ml-1"></i>
      </a>
    )}
  </div>
);

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'projects'>('experience');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'experience':
        return <div className="animate-fade-in">{EXPERIENCE_DATA.map((item, index) => <TimelineItem key={index} item={item} />)}</div>;
      case 'education':
        return <div className="animate-fade-in">{EDUCATION_DATA.map((item, index) => <TimelineItem key={index} item={item} />)}</div>;
      case 'projects':
        return <div className="animate-fade-in">{PROJECTS_DATA.map((item, index) => <ProjectItem key={index} project={item} />)}</div>;
      default:
        return null;
    }
  };

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <SectionTitle title="About Me" />
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-lg overflow-hidden border-4 border-[#30a8f2]/20 shadow-lg">
                <img src="https://picsum.photos/seed/about/400/400" alt="About Izzedeen" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:w-2/3">
            <p className="text-[#c9d1d9] text-lg mb-8 text-justify">
              Results-driven Backend Developer with hands-on experience and strong expertise in JavaScript, TypeScript, Node.js, and Nest.js frameworks. I have a demonstrated ability to design, develop, and implement scalable server-side applications and RESTful APIs from concept to production. Passionate about creating innovative and efficient software solutions with a focus on performance optimization, code quality, and best practices.
            </p>
            <h3 className="text-2xl font-bold text-white mb-6">My Skills</h3>
            <div className="flex flex-wrap gap-3 mb-10">
              {SKILLS_DATA.flatMap(cat => cat.items).map(skill => (
                <span key={skill} className="bg-[#161b22] border border-[#21262d] text-[#c9d1d9] text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 hover:bg-[#30a8f2] hover:text-white cursor-default">
                  {skill}
                </span>
              ))}
            </div>
            
            <div className="mb-8 flex flex-wrap gap-4 border-b border-[#21262d] pb-4">
              {['experience', 'education', 'projects'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`capitalize text-lg font-semibold py-2 px-4 rounded-md transition-all duration-300 ${activeTab === tab ? 'bg-[#30a8f2] text-white' : 'text-[#8b949e] hover:bg-[#161b22]'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="min-h-[300px]">{renderTabContent()}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
