import React, { useState } from 'react';

interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: "job-1",
    title: "Front-End Development Course",
    company: "Learn More Foundation",
    period: "60 Hours",
    description: [
      "Completed comprehensive training in frontend fundamentals and modern styling techniques under international accreditation standards.",
      "Accredited by The Canadian Board & Palestinian ISO.",
    ],
  },
  {
    id: "job-2",
    title: "React Development Trainee",
    company: "Gaza Sky Geeks",
    period: "120 Hours",
    description: [
      "Focused on building scalable web applications using React.js, managing state, and integrating modern frontend workflows.",
    ],
  },
  {
    id: "job-3",
    title: "React Development Trainee",
    company: "Gaza Tech Builders",
    period: "120 Hours",
    description: [
      "Advanced training in component-based architecture and developing responsive user interfaces.",
    ],
  },
  {
    id: "job-4",
    title: "Web Development Intern",
    company: "Aristo Software Company",
    period: "Khareejan Qader",
    description: [
      "Part of the \"Capable Graduate\" (Khareejan Qader) Program.",
      "Gained hands-on experience in a professional software environment, contributing to web development projects and local software solutions.",
    ],
  },
  {
    id: "job-5",
    title: "Technical Intern",
    company: "Nasser Hospital",
    period: "Field Training",
    description: [
      "Provided technical support and assisted in maintaining IT infrastructure within a high-pressure healthcare environment.",
    ],
  },
];

const Mentorship: React.FC = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <section id="experience" className="py-40 relative section-animate">
      <div className="container mx-auto px-6">
        <header className="mb-16">
          <h2 className="text-5xl sm:text-8xl font-black text-white tracking-tighter mb-6 text-glow">
            My Experience.
          </h2>
          <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-xs">
            Professional Journey
          </p>
        </header>

        <div className="max-w-4xl mx-auto space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className={`bento-box px-6 transition-all duration-300 ${openItem === exp.id ? 'bg-white/[0.08]' : ''}`}
            >
              <button
                onClick={() => toggle(exp.id)}
                className="w-full py-6 group"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20 group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <i className="fas fa-briefcase text-white"></i>
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-xl font-bold text-white group-hover:text-pink-300 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-slate-400">{exp.company}</p>
                  </div>
                  <span className="hidden sm:block px-4 py-2 bg-pink-500/10 text-pink-300 rounded-full text-sm font-semibold border border-pink-500/20 shrink-0">
                    {exp.period}
                  </span>
                  <i className={`fas fa-chevron-down text-slate-400 transition-transform duration-300 shrink-0 ${openItem === exp.id ? 'rotate-180' : ''}`}></i>
                </div>
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${openItem === exp.id ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                <ul className="space-y-3 pl-4 sm:pl-16">
                  {exp.description.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-pink-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mentorship;