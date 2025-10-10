import React, { useState } from 'react';
import type { Experience, Education } from '../types';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-4xl font-bold text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-sky-500 rounded-full"></span>
  </h2>
);

const TimelineItem: React.FC<{ item: Experience | Education }> = ({ item }) => (
  <div className="mb-8 ps-8 relative border-s-2 border-slate-700 before:content-[''] before:absolute before:w-4 before:h-4 before:bg-sky-500 before:rounded-full before:start-[-9px] before:top-1 before:border-4 before:border-slate-800">
     <div className="p-4 bg-slate-800 rounded-lg border border-slate-700/80 shadow-sm">
        <span className="block text-sm font-semibold text-slate-400 mb-2">{item.date}</span>
        <h4 className="text-xl font-bold text-slate-100 mb-1">
          {'title' in item ? item.title : item.degree} 
          <span className="text-base font-normal text-slate-400"> - {'company' in item ? item.company : item.institution}</span>
        </h4>
        {Array.isArray(item.description) ? (
          <ul className="list-disc list-inside text-slate-300 space-y-1 text-sm">
            {item.description.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
        ) : (
          <p className="text-slate-300 text-sm">{item.description}</p>
        )}
     </div>
  </div>
);

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const { t } = useLocalization();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'experience':
        return <div className="animate-fade-in">{t.EXPERIENCE_DATA.map((item, index) => <TimelineItem key={index} item={item} />)}</div>;
      case 'education':
        return <div className="animate-fade-in">{t.EDUCATION_DATA.map((item, index) => <TimelineItem key={index} item={item} />)}</div>;
      default:
        return null;
    }
  };
  
  const tabs = [
      { id: 'experience', label: t.ABOUT.experienceTab },
      { id: 'education', label: t.ABOUT.educationTab },
  ]

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.ABOUT.title} />
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="lg:w-1/3 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 p-2 border-slate-700/50 shadow-lg">
                <img src= "https://res.cloudinary.com/da7it6zox/image/upload/v1760084789/heroSection_a91vk1.png" alt="About Izzedeen" className="w-full h-full object-cover rounded-lg" />
            </div>
          </div>
          <div className="lg:w-2/3">
            <p className="text-slate-300 text-lg mb-8 text-justify">
              {t.ABOUT.bio}
            </p>
            <h3 className="text-2xl font-bold text-slate-100 mb-6">{t.ABOUT.skillsTitle}</h3>
            <div className="space-y-6 mb-10">
              {t.SKILLS_DATA.skills.map(({ category, items }) => (
                <div key={category} className="p-4 bg-slate-800 border border-slate-700 rounded-lg shadow-sm">
                  <h4 className="text-lg font-semibold text-sky-400 mb-3">{category}</h4>
                  <div className="flex flex-wrap gap-3">
                    {items.map(skill => (
                      <span key={skill} className="bg-sky-500/10 text-sky-300 text-sm font-medium px-4 py-1.5 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mb-8 flex flex-wrap gap-2 border-b-2 border-slate-700 pb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`capitalize text-lg font-semibold py-2 px-5 rounded-t-md transition-all duration-300 relative ${activeTab === tab.id ? 'text-slate-50' : 'text-slate-400 hover:bg-slate-800'}`}
                >
                  {tab.label}
                  {activeTab === tab.id && <span className="absolute bottom-[-2px] left-0 w-full h-0.5 bg-sky-500"></span>}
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