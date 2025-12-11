import React, { useState } from 'react';
import type { Experience, Education } from '../types';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r rtl:bg-gradient-to-l from-sky-500 to-teal-500 rounded-full"></span>
  </h2>
);

const TimelineItem: React.FC<{ item: Experience | Education, index: number }> = ({ item, index }) => {
    const isEven = index % 2 === 0;
    
    // Determine the alignment classes based on the index for desktop view
    const alignmentClasses = isEven 
      ? 'lg:self-start lg:text-left lg:pr-12' 
      : 'lg:self-end lg:text-right lg:pl-12';

    return (
        <div className={`relative w-full lg:w-1/2 flex ${isEven ? 'lg:justify-start' : 'lg:justify-end'} ${alignmentClasses} pl-12 lg:pl-0`}>

            <div className="glass-card p-6 mb-8 transform lg:hover:-translate-y-1 lg:hover:scale-[1.02] w-full animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex flex-col lg:flex-row items-start justify-between mb-3 flex-wrap gap-2">
                    <div className="flex-1">
                        <h4 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">
                          {'title' in item ? item.title : item.degree}
                        </h4>
                        <p className="text-base font-normal text-slate-600 dark:text-slate-300 mt-1">
                            {'company' in item ? item.company : item.institution}
                        </p>
                    </div>
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 whitespace-nowrap mt-1">
                        {item.date}
                    </span>
                </div>
                
                {Array.isArray(item.description) && (
                  <ul className={`list-disc list-inside text-slate-600 dark:text-slate-300 space-y-2 text-sm marker:text-sky-500 pt-2 border-t border-slate-200 dark:border-slate-800/50 mt-4 ${isEven ? 'lg:text-left' : 'lg:text-right'}`}>
                    {item.description.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>
                )}
            </div>
        </div>
    );
};

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const { t } = useLocalization();

  const getIconForCategory = (category: string) => {
    const iconMap: { [key: string]: string } = {
      // English keys
      "Programming Languages": "fa-code",
      "Backend Frameworks": "fa-server",
      "Frontend Technologies": "fa-desktop",
      "Databases": "fa-database",
      "ORMs & ODMs": "fa-layer-group",
      "DevOps & Tools": "fa-tools",
      "Project Management": "fa-tasks",
      "Data Analysis": "fa-chart-bar",
      // Arabic keys
      "لغات البرمجة": "fa-code",
      "Frontend (مزايا سريعة)": "fa-desktop",
      "قواعد البيانات": "fa-database",
      "إدارة المشاريع": "fa-tasks",
      "تحليل البيانات": "fa-chart-bar",
    };
    return iconMap[category] || 'fa-microchip'; // fallback icon
  };
  
  const renderTimelineContent = () => {
      const data = activeTab === 'experience' ? t.EXPERIENCE_DATA : t.EDUCATION_DATA;
      return (
          <div className="timeline-container relative w-full flex flex-col items-center">
              {data.map((item, index) => <TimelineItem key={index} item={item} index={index} />)}
          </div>
      );
  };
  
  const tabs = [
      { id: 'experience', label: t.ABOUT.experienceTab },
      { id: 'education', label: t.ABOUT.educationTab },
  ]

  return (
    <section id="about" className="py-24 section-animate">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.ABOUT.title} />
        
        <p className="text-slate-600 dark:text-slate-300 text-lg mb-16 text-center max-w-3xl mx-auto leading-relaxed">
            {t.ABOUT.bio}
        </p>

        <div className="mb-20">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-12 text-center">{t.ABOUT.skillsTitle}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {t.SKILLS_DATA.skills.map(({ category, items }) => (
                <div key={category} className="glass-card p-6 flex flex-col items-start text-left h-full transition-transform transform hover:-translate-y-2">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-900/50 flex items-center justify-center border-2 border-slate-200 dark:border-slate-700 flex-shrink-0">
                            <i className={`fas ${getIconForCategory(category)} text-sky-500 dark:text-sky-400 text-2xl`}></i>
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">{category}</h4>
                    </div>
                    <ul className="space-y-2.5 w-full">
                        {items.map(skill => (
                            <li key={skill} className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
                                <i className="fas fa-check-circle text-teal-500 text-sm opacity-80"></i>
                                <span>{skill}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
            </div>
        </div>
            
        <div className="mt-16">
            <div className="flex justify-center items-center gap-6 mb-12 border-b-2 border-slate-200 dark:border-slate-800 pb-4 max-w-sm mx-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`
                            capitalize text-lg text-center font-semibold py-2 px-4
                            transition-colors duration-300 relative whitespace-nowrap 
                            ${activeTab === tab.id 
                                ? 'text-slate-900 dark:text-white' 
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                            }
                        `}
                    >
                        {tab.label}
                        {activeTab === tab.id && (
                             <span className="absolute bottom-[-18px] left-0 w-full h-1 bg-gradient-to-r rtl:bg-gradient-to-l from-sky-500 to-teal-500 rounded-full animate-fade-in-up"></span>
                        )}
                    </button>
                ))}
            </div>

            <div className="mt-12 min-h-[300px]">
                {renderTimelineContent()}
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;