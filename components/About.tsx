import React, { useState } from 'react';
import type { Experience, Education } from '../types';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-sky-500 to-purple-500 rounded-full"></span>
  </h2>
);

const TimelineItem: React.FC<{ item: Experience | Education }> = ({ item }) => (
  <div className="mb-8 ps-10 relative border-s-2 border-slate-700/50">
      <div className="absolute w-4 h-4 bg-sky-500 rounded-full start-[-9px] top-1 border-4 border-slate-900 ring-4 ring-sky-500/20"></div>
     <div className="glass-card p-6">
        <span className="block text-sm font-semibold text-slate-400 mb-2">{item.date}</span>
        <h4 className="text-lg md:text-xl font-bold text-slate-100 mb-1">
          {'title' in item ? item.title : item.degree} 
          <span className="text-sm md:text-base font-normal text-slate-400"> - {'company' in item ? item.company : item.institution}</span>
        </h4>
        {Array.isArray(item.description) ? (
          <ul className="list-disc list-inside text-slate-300 space-y-1 text-sm marker:text-sky-400">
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
    <section id="about" className="py-24 section-animate">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.ABOUT.title} />
        <div className="glass-card p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="lg:w-1/3 flex justify-center">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 p-2 border-slate-700/50 shadow-lg bg-slate-900">
                    <img src= "https://res.cloudinary.com/da7it6zox/image/upload/v1760084789/heroSection_a91vk1.png" alt="About Izzedeen" className="w-full h-full object-cover rounded-lg" />
                </div>
            </div>
            <div className="lg:w-2/3">
                <p className="text-slate-300 text-lg mb-8 text-justify leading-relaxed">
                {t.ABOUT.bio}
                </p>
                <h3 className="text-2xl font-bold text-slate-100 mb-6">{t.ABOUT.skillsTitle}</h3>
                <div className="space-y-6 mb-10">
                {t.SKILLS_DATA.skills.map(({ category, items }) => (
                    <div key={category} className="glass-card p-4">
                    <h4 className="text-lg font-semibold text-sky-400 mb-3">{category}</h4>
                    <div className="flex flex-wrap gap-3">
                        {items.map(skill => (
                        <span key={skill} className="bg-sky-400/10 text-sky-300 text-sm font-medium px-4 py-1.5 rounded-full">
                            {skill}
                        </span>
                        ))}
                    </div>
                    </div>
                ))}
                </div>
            </div>
            </div>
            
            <div className="mt-12">
                <div className="mb-8 flex flex-wrap gap-2 border-b-2 border-slate-700 pb-4">
                {tabs.map((tab) => (
                    <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`capitalize text-lg font-semibold py-2 px-5 rounded-t-md transition-all duration-300 relative ${activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:bg-white/5'}`}
                    >
                    {tab.label}
                    {activeTab === tab.id && <span className="absolute bottom-[-2px] left-0 w-full h-0.5 bg-gradient-to-r from-sky-500 to-purple-500"></span>}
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