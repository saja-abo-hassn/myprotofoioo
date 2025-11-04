import React, { useEffect, useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CVSection: React.FC<{ title: string; children: React.ReactNode; icon: string }> = ({ title, children, icon }) => (
    <section className="mb-8">
        <h3 className="text-lg font-bold text-sky-400 mb-4 flex items-center gap-3">
            <i className={`fas ${icon} w-5 text-center`}></i>
            <span>{title}</span>
        </h3>
        {children}
    </section>
);

const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLocalization();
  const [activeTab, setActiveTab] = useState<'digital' | 'pdf'>('digital');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const TabButton: React.FC<{
    label: string;
    isActive: boolean;
    onClick: () => void;
  }> = ({ label, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`relative px-4 py-2 text-sm font-semibold transition-colors duration-300 rounded-md ${
        isActive ? 'text-white' : 'text-slate-400 hover:text-white'
      }`}
    >
      {label}
      {isActive && (
        <span
          className="absolute inset-x-0 bottom-0 h-full rounded-md bg-white/10 -z-10"
        />
      )}
    </button>
  );

  return (
    <div
      className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in-up"
      style={{ animationDuration: '300ms' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-title"
    >
      <div
        className="glass-card w-full max-w-5xl h-full max-h-[90vh] rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex-shrink-0 p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
              <img 
                src="https://res.cloudinary.com/da7it6zox/image/upload/w_96,h_96,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png"
                alt={t.HERO.name}
                className="w-12 h-12 rounded-full border-2 border-slate-700"
              />
              <div>
                  <h2 id="cv-title" className="text-xl font-bold text-white">{t.HERO.name}</h2>
                  <p className="text-slate-400 text-sm">Backend Web Developer | Node.js Developer</p>
              </div>
          </div>

          <div className="hidden sm:flex items-center border border-slate-700 rounded-lg p-1 bg-slate-900/50">
              <TabButton label={t.CV_MODAL.digitalCVTab} isActive={activeTab === 'digital'} onClick={() => setActiveTab('digital')} />
              <TabButton label={t.CV_MODAL.pdfPreviewTab} isActive={activeTab === 'pdf'} onClick={() => setActiveTab('pdf')} />
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close CV"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </header>

        <main className="flex-1 overflow-hidden">
            {activeTab === 'digital' ? (
                 <div className="h-full overflow-y-auto scrollbar-thin p-6 md:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Left Column */}
                        <aside className="md:col-span-1 md:border-e md:border-white/10 md:pe-8">
                            <CVSection title={t.CONTACT.getInTouch} icon="fa-address-book">
                                <ul className="space-y-3 text-sm text-slate-300">
                                    <li><i className="fas fa-envelope fa-fw me-2 text-slate-500"></i>izzedeenalfarra123@gmail.com</li>
                                    <li><i className="fas fa-phone fa-fw me-2 text-slate-500"></i>+20 1018055912</li>
                                    <li><i className="fas fa-map-marker-alt fa-fw me-2 text-slate-500"></i>Cairo, Egypt</li>
                                    <li><i className="fab fa-linkedin fa-fw me-2 text-slate-500"></i><a href="https://www.linkedin.com/in/z4dev" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400">linkedin.com/in/z4dev</a></li>
                                    <li><i className="fab fa-github fa-fw me-2 text-slate-500"></i><a href="https://github.com/z4dev" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400">github.com/z4dev</a></li>
                                </ul>
                            </CVSection>

                            <CVSection title={t.ABOUT.skillsTitle} icon="fa-star">
                                <div className="space-y-4">
                                    {t.SKILLS_DATA.skills.map(skill => (
                                        <div key={skill.category}>
                                            <h4 className="font-semibold text-slate-200 mb-2 text-sm">{skill.category}</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {skill.items.map(item => (
                                                    <span key={item} className="bg-sky-400/10 text-sky-300 text-xs font-medium px-3 py-1 rounded-full border border-sky-400/20">{item}</span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CVSection>

                            <CVSection title={t.ABOUT.educationTab} icon="fa-graduation-cap">
                                <div className="space-y-4">
                                    {t.EDUCATION_DATA.map(edu => (
                                        <div key={edu.institution}>
                                            <h4 className="font-semibold text-slate-200">{edu.degree}</h4>
                                            <p className="text-sm text-slate-400">{edu.institution}</p>
                                            <p className="text-xs text-slate-500 mt-1">{edu.date}</p>
                                        </div>
                                    ))}
                                </div>
                            </CVSection>

                            <CVSection title={t.CV_MODAL.languages} icon="fa-language">
                              <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                      <span className="font-semibold text-slate-200">{t.CV_MODAL.arabic}</span>
                                      <span className="text-slate-400">{t.CV_MODAL.arabicLevel}</span>
                                  </div>
                                  <div className="flex justify-between">
                                      <span className="font-semibold text-slate-200">{t.CV_MODAL.english}</span>
                                      <span className="text-slate-400">{t.CV_MODAL.englishLevel}</span>
                                  </div>
                              </div>
                            </CVSection>
                        </aside>
                        
                        {/* Right Column */}
                        <section className="md:col-span-2">
                            <CVSection title={t.CV_MODAL.professionalSummary} icon="fa-user">
                                <p className="text-slate-300 text-sm leading-relaxed">{t.ABOUT.bio}</p>
                            </CVSection>
                            
                            <CVSection title={t.ABOUT.experienceTab} icon="fa-briefcase">
                                <div className="relative border-s border-slate-700 ms-3 space-y-8">
                                    {t.EXPERIENCE_DATA.map((exp, index) => (
                                        <div key={index} className="relative ps-8">
                                            <span className="absolute flex items-center justify-center w-6 h-6 bg-slate-800 rounded-full -start-3 ring-4 ring-slate-900">
                                                <i className="fas fa-briefcase text-sky-400 text-xs"></i>
                                            </span>
                                            <h4 className="text-md font-semibold text-white">{exp.title}</h4>
                                            <p className="text-sm font-normal text-slate-400">{exp.company}</p>
                                            <time className="block mb-2 text-xs font-normal leading-none text-slate-500">{exp.date}</time>
                                            <ul className="list-disc list-inside text-slate-300 space-y-1 text-sm marker:text-sky-400">
                                                {exp.description.map((d, i) => <li key={i}>{d}</li>)}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </CVSection>

                            <CVSection title={t.CV_MODAL.projects} icon="fa-code-branch">
                                <div className="relative border-s border-slate-700 ms-3 space-y-8">
                                    {t.PROJECTS_DATA.map((proj, index) => (
                                        <div key={index} className="relative ps-8">
                                            <span className="absolute flex items-center justify-center w-6 h-6 bg-slate-800 rounded-full -start-3 ring-4 ring-slate-900">
                                                <i className="fas fa-code-branch text-sky-400 text-xs"></i>
                                            </span>
                                            <h4 className="text-md font-semibold text-white">{proj.title}</h4>
                                            <p className="text-slate-300 text-sm mt-1">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </CVSection>
                        </section>
                    </div>
                </div>
            ) : (
                <div className="w-full h-full bg-slate-800 p-1">
                     <iframe 
                        src="https://drive.google.com/file/d/1Q62e1fiW8rlIoHNzHuB-pK2Dw2OwMaZm/preview"
                        className="w-full h-full border-0 rounded-lg"
                        title={t.CV_MODAL.pdfPreviewTitle}
                        aria-label={t.CV_MODAL.pdfPreviewTitle}
                     ></iframe>
                </div>
            )}
        </main>

        <footer className="flex-shrink-0 p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
             <div className="flex sm:hidden items-center border border-slate-700 rounded-lg p-1 bg-slate-900/50 w-full">
                <TabButton label={t.CV_MODAL.digitalCVTab} isActive={activeTab === 'digital'} onClick={() => setActiveTab('digital')} />
                <TabButton label={t.CV_MODAL.pdfPreviewTab} isActive={activeTab === 'pdf'} onClick={() => setActiveTab('pdf')} />
            </div>
            <a 
              href="https://drive.google.com/file/d/1Q62e1fiW8rlIoHNzHuB-pK2Dw2OwMaZm/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              download="Izzedeen_Alfarra_CV.pdf"
              className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-2 px-6 rounded-full hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20 inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-download"></i>
              {t.CONTACT.downloadCV}
            </a>
        </footer>
      </div>
    </div>
  );
};

export default CVModal;