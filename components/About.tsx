import React, { useState } from 'react';
import type { Experience, Education } from '../types';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r rtl:bg-gradient-to-l from-sky-500 to-teal-500 rounded-full"></span>
  </h2>
);

const InfoCard: React.FC<{ item: Experience | Education }> = ({ item }) => (
    <div className="bg-slate-800/50 rounded-xl p-6 mb-6 lg:bg-transparent lg:p-0 lg:mb-0 lg:rounded-none lg:glass-card lg:hover:-translate-y-1 lg:transition-transform lg:transform">
        <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
            <div className="flex-1">
                <h4 className="text-lg md:text-xl font-bold text-slate-100">
                  {'title' in item ? item.title : item.degree}
                </h4>
                <p className="text-base font-normal text-slate-300 mt-1">
                    {'company' in item ? item.company : item.institution}
                </p>
            </div>
            <span className="text-sm font-semibold text-slate-400 bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-700 whitespace-nowrap mt-1">
                {item.date}
            </span>
        </div>
        
        {Array.isArray(item.description) ? (
          <ul className="list-disc list-inside text-slate-300 space-y-2 text-sm marker:text-sky-400 pt-2 border-t border-slate-800/50 mt-4">
            {item.description.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
        ) : (
          <p className="text-slate-300 text-sm pt-2 border-t border-slate-800/50 mt-4">{item.description}</p>
        )}
    </div>
);


const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const { t } = useLocalization();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'experience':
        return <div className="animate-fade-in space-y-6 lg:space-y-0">{t.EXPERIENCE_DATA.map((item, index) => <InfoCard key={index} item={item} />)}</div>;
      case 'education':
        return <div className="animate-fade-in space-y-6 lg:space-y-0">{t.EDUCATION_DATA.map((item, index) => <InfoCard key={index} item={item} />)}</div>;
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
        <div className="-mx-6 bg-slate-900/70 py-10 sm:mx-0 sm:rounded-2xl lg:bg-transparent lg:p-12 lg:glass-card lg:py-12">
            <div className="flex flex-col lg:flex-row lg:rtl:flex-row-reverse items-center gap-12 lg:gap-16 px-6 sm:px-8 lg:px-0">
            <div className="lg:w-1/3 flex-shrink-0">
                <img 
                  src="https://res.cloudinary.com/da7it6zox/image/upload/w_384,h_384,c_fill,g_face,f_auto,q_auto/v1760084773/About_rfbodp.jpg"
                  srcSet="https://res.cloudinary.com/da7it6zox/image/upload/w_192,h_192,c_fill,g_face,f_auto,q_auto/v1760084773/About_rfbodp.jpg 1x, https://res.cloudinary.com/da7it6zox/image/upload/w_384,h_384,c_fill,g_face,f_auto,q_auto/v1760084773/About_rfbodp.jpg 2x"
                  alt="About Izzedeen" 
                  className="w-48 h-48 rounded-full object-cover border-4 border-slate-700 shadow-lg mx-auto"
                  width="192"
                  height="192"
                  loading="lazy"
                  decoding="async"
                />
            </div>
            <div className="lg:w-2/3">
                <p className="text-slate-300 text-lg mb-8 text-center lg:text-start leading-relaxed">
                {t.ABOUT.bio}
                </p>
                <h3 className="text-2xl font-bold text-slate-100 mb-6 text-center lg:text-start">{t.ABOUT.skillsTitle}</h3>
                <div className="space-y-6 mb-10">
                {t.SKILLS_DATA.skills.map(({ category, items }) => (
                    <div key={category} className="bg-slate-800/50 p-4 rounded-xl lg:bg-transparent lg:glass-card">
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
            
            <div className="mt-16 px-6 sm:px-8 lg:px-0">
              <div className="flex flex-col lg:flex-row lg:rtl:flex-row-reverse gap-8 lg:gap-12">
                  {/* Tabs container - switches from row on mobile to column on desktop */}
                  <div className="flex flex-row lg:flex-col lg:items-start border-b-2 lg:border-b-0 border-slate-700/60 lg:ltr:border-r-2 lg:ltr:pr-8 lg:rtl:border-l-2 lg:rtl:pl-8">
                      {tabs.map((tab) => (
                          <button
                              key={tab.id}
                              onClick={() => setActiveTab(tab.id as any)}
                              className={`
                                  flex-1 lg:flex-none capitalize text-lg text-center lg:text-start font-semibold py-3 px-4 lg:px-0 lg:py-3
                                  transition-colors duration-300 relative whitespace-nowrap 
                                  ${activeTab === tab.id 
                                      ? 'text-white' 
                                      : 'text-slate-400 hover:text-white'
                                  }
                              `}
                          >
                              {tab.label}
                              {/* Active indicator SPAN */}
                              {activeTab === tab.id && (
                                   <span className="
                                      absolute 
                                      bg-gradient-to-r rtl:bg-gradient-to-l from-sky-500 to-teal-500 rounded-full
                                      /* Mobile styles: underline */
                                      bottom-[-2px] left-0 w-full h-0.5
                                      /* Desktop styles: vertical bar */
                                      lg:bg-gradient-to-b lg:top-1/2 lg:-translate-y-1/2 lg:w-1 lg:h-3/4 lg:ltr:left-auto lg:ltr:right-[-34px] lg:rtl:right-auto lg:rtl:left-[-34px]
                                   "></span>
                              )}
                          </button>
                      ))}
                  </div>

                  {/* Content container */}
                  <div className="flex-1 min-h-[300px] mt-4 lg:mt-0">
                      {renderTabContent()}
                  </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;