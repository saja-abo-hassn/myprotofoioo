import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
    <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-12 text-center relative">
      {title}
      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-sky-500 to-purple-500 rounded-full"></span>
    </h2>
  );

const ContactInfoItem: React.FC<{icon: string, title: string, value: string, href?: string}> = ({icon, title, value, href}) => (
    <div className="glass-card p-6 rounded-lg flex flex-col items-center text-center gap-3 flex-1 min-w-[220px] transition-transform transform hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10">
        <div className="w-16 h-16 rounded-full bg-slate-900/50 flex items-center justify-center mb-2 border-2 border-slate-700">
            <i className={`fas ${icon} text-sky-400 text-3xl`}></i>
        </div>
        <div>
            <h4 className="font-semibold text-slate-100 text-lg">{title}</h4>
            {href ? (
                <a href={href} className="text-slate-300 hover:text-sky-400 transition-colors break-all">{value}</a>
            ) : (
                <p className="text-slate-300 break-all">{value}</p>
            )}
        </div>
    </div>
);

const SocialLink: React.FC<{href: string, icon: string, label: string}> = ({href, icon, label}) => (
     <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-20 h-20 flex items-center justify-center glass-card text-slate-400 hover:bg-white/5 hover:text-white hover:border-sky-500/50 transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-sky-500/20">
        <i className={`fab ${icon} text-3xl`}></i>
    </a>
)

const Contact: React.FC = () => {
  const { t } = useLocalization();

  return (
    <section id="contact" className="py-24 section-animate">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.CONTACT.getInTouch} />
        <div className="max-w-4xl mx-auto text-center">
            <p className="text-slate-300 mb-10 text-lg max-w-3xl mx-auto">
                {t.CONTACT.description}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 mb-12">
                <ContactInfoItem icon="fa-envelope" title={t.CONTACT.email} value="izzedeenalfarra123@gmail.com" href="mailto:izzedeenalfarra123@gmail.com" />
                <ContactInfoItem icon="fa-phone" title={t.CONTACT.phone} value="+20 1018055912" />
                <ContactInfoItem icon="fa-map-marker-alt" title={t.CONTACT.location} value="Cairo, Egypt" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mt-12 mb-4">{t.CONTACT.followMe}</h3>
            <div className="flex justify-center gap-6">
                <SocialLink href="https://github.com/z4dev" icon="fa-github" label="GitHub Profile" />
                <SocialLink href="https://www.linkedin.com/in/z4dev" icon="fa-linkedin" label="LinkedIn Profile" />
                <SocialLink href="https://discordapp.com/users/993778906010226749" icon="fa-discord" label="Discord Profile" />
                <SocialLink href="https://www.instagram.com/z4dev" icon="fa-instagram" label="Instagram Profile" />
            </div>
            <div className="mt-12">
                <a href="https://drive.google.com/file/d/1Q62e1fiW8rlIoHNzHuB-pK2Dw2OwMaZm/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="inline-block bg-transparent text-sky-400 font-bold py-3 px-8 rounded-full border-2 border-sky-400 hover:bg-sky-400/10 transition-all duration-300 transform hover:scale-105">
                {t.CONTACT.viewCV}
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;