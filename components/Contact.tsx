import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
    <div className="mb-16 text-center">
        <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter mb-4 text-glow">
            {title}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-amber-200 mx-auto rounded-full"></div>
    </div>
);

const ContactInfoItem: React.FC<{icon: string, title: string, value: string, href?: string}> = ({icon, title, value, href}) => (
<div className="bento-box p-6 flex items-center gap-6 border-white/5 hover:border-rose-400/30">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 flex-shrink-0 text-rose-300">
            <i className={`fas ${icon} text-xl`}></i>
        </div>
        <div className="text-left overflow-hidden">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">{title}</h4>
            {href ? (
                <a href={href} className="text-white hover:text-rose-300 transition-colors break-all font-bold text-base truncate block">{value}</a>
            ) : (
                <p className="text-white font-bold text-base truncate">{value}</p>
            )}
        </div>
    </div>
);

const SocialLink: React.FC<{href: string, icon: string, label: string}> = ({href, icon, label}) => (
     <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-14 h-14 flex items-center justify-center bento-box border-white/5 text-slate-400 hover:text-white hover:border-rose-400/30 transition-all duration-300 transform hover:-translate-y-1">
        <i className={`fab ${icon} text-xl`}></i>
    </a>
)

interface ContactProps {
  onOpenCvModal: () => void;
}

const Contact: React.FC<ContactProps> = ({ onOpenCvModal }) => {
  const { t } = useLocalization();
  const [copySuccess, setCopySuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    messageKey?: 'errorMessage' | 'rateLimitMessage';
    apiMessage?: string;
  }>({ type: 'idle' });

  const isLoading = status.type === 'loading';

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus({ type: 'idle' });
  };
  
  const handleCopyEmail = () => {
    const email = 'sajatab0@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      setCopySuccess(t.CONTACT.emailCopied);
      setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
      // Handle error without console log
    });
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading' });

    try {
      const response = await fetch('https://formspree.io/f/xyklygko', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success' });
        resetForm();
      } else {
        const errorData = await response.json();
        setStatus({ 
          type: 'error', 
          messageKey: 'errorMessage',
          apiMessage: errorData.errors ? errorData.errors.map((e: any) => e.message).join(', ') : undefined
        });
      }
    } catch (error) {
      setStatus({ type: 'error', messageKey: 'errorMessage' });
    }
  };
  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };
  
  const inputGroupClass = "relative group flex flex-col";
const baseInputStyles = "peer w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-14 text-white placeholder-transparent focus:outline-none focus:border-rose-400/50 focus:ring-4 focus:ring-rose-400/10 transition-all duration-300";
  const iconStyles = "absolute left-5 top-[18px] text-slate-500 group-focus-within:text-rose-300 transition-colors pointer-events-none";
  const labelStyles = "absolute left-14 top-4 text-slate-500 text-sm font-medium transition-all pointer-events-none peer-focus:-translate-y-9 peer-focus:text-rose-300 peer-focus:text-xs peer-[:not(:placeholder-shown)]:-translate-y-9 peer-[:not(:placeholder-shown)]:text-xs";

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.CONTACT.getInTouch} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bento-box p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                 <i className="fas fa-envelope-open-text text-9xl"></i>
              </div>

              {status.type === 'success' ? (
                 <div className="text-center py-20 animate-fade-in-up">
<div className="w-20 h-20 rounded-full bg-rose-400/20 flex items-center justify-center mb-8 mx-auto border border-rose-400/30">
                        <i className="fas fa-check text-3xl text-rose-300"></i>
                    </div>
                    <h3 className="text-3xl font-black text-white mb-4">{t.CONTACT.form.successTitle}</h3>
                    <p className="text-slate-400 mb-10 max-w-xs mx-auto">{t.CONTACT.form.successMessage}</p>
                    <button onClick={resetForm} className="btn-elite text-xs tracking-widest">
                        <span>{t.CONTACT.form.sendAnotherButton}</span>
                    </button>
                </div>
              ) : (
                <>
                  <header className="mb-12">
                    <h3 className="text-2xl font-black text-white mb-2">{t.CONTACT.form.title}</h3>
                    <p className="text-slate-500 text-sm font-medium">{t.CONTACT.description}</p>
                  </header>

                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className={inputGroupClass}>
                        <i className={`fas fa-user ${iconStyles}`}></i>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={baseInputStyles} placeholder={t.CONTACT.form.nameLabel} required />
                        <label htmlFor="name" className={labelStyles}>{t.CONTACT.form.nameLabel}</label>
                      </div>
                      <div className={inputGroupClass}>
                        <i className={`fas fa-at ${iconStyles}`}></i>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={baseInputStyles} placeholder={t.CONTACT.form.emailLabel} required />
                        <label htmlFor="email" className={labelStyles}>{t.CONTACT.form.emailLabel}</label>
                      </div>
                    </div>
                    
                    <div className={inputGroupClass}>
                      <i className={`fas fa-hashtag ${iconStyles}`}></i>
                      <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className={`${baseInputStyles} appearance-none cursor-pointer`}
                          required
                      >
                          <option value="" disabled>{t.CONTACT.form.subjectPlaceholder}</option>
                          {t.CONTACT.form.subjectOptions.map((option) => (
                              <option key={option.value} value={option.label} className="bg-slate-900">{option.label}</option>
                          ))}
                      </select>
                      <i className="fas fa-chevron-down absolute right-5 top-[18px] text-slate-500 text-xs pointer-events-none"></i>
                    </div>

                    <div className={inputGroupClass}>
                        <i className={`fas fa-message ${iconStyles} !top-6`}></i>
                        <textarea id="message" name="message" value={formData.message} onChange={handleChange} onKeyDown={handleTextareaKeyDown} rows={5} className={`${baseInputStyles} !pt-5 !h-40`} placeholder={t.CONTACT.form.messageLabel} required></textarea>
                        <label htmlFor="message" className={`${labelStyles} !top-5`}>{t.CONTACT.form.messageLabel}</label>
                        <p className="mt-4 text-[10px] text-slate-600 font-bold uppercase tracking-widest flex items-center gap-2">
                          <i className="fas fa-keyboard"></i>
                          {t.CONTACT.form.messageHint}
                        </p>
                    </div>

                    {status.type === 'error' && (
                      <div className="p-4 rounded-xl text-xs bg-red-500/10 border border-red-500/20 text-red-400 font-bold flex items-center gap-3">
                        <i className="fas fa-triangle-exclamation"></i>
                        {status.apiMessage || (status.messageKey && t.CONTACT.form[status.messageKey])}
                      </div>
                    )}

                    <button type="submit" disabled={isLoading} className="btn-elite btn-elite-primary w-full justify-center py-5">
                       {isLoading ? (
                         <span className="flex items-center gap-3">
                           <i className="fas fa-circle-notch fa-spin"></i>
                           {t.CONTACT.form.sendingButton}
                         </span>
                       ) : (
                         <span className="flex items-center gap-3">
                           <span>{t.CONTACT.form.sendButton}</span>
                           <i className="fas fa-paper-plane text-xs"></i>
                         </span>
                       )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Info Side */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="space-y-4">
              <ContactInfoItem icon="fa-envelope" title={t.CONTACT.email} value="sajatab0@gmail.com" href="mailto:sajatab0@gmail.com" />
              <ContactInfoItem icon="fa-phone" title={t.CONTACT.phone} value="+972 594334334" href="tel:+972594334334" />
              <ContactInfoItem icon="fa-location-dot" title={t.CONTACT.location} value={t.CONTACT.locationValue} />
            </div>

            <div className="bento-box p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                   <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-2">{t.CONTACT.digitalDossier}</h4>
                   <button onClick={onOpenCvModal} className="text-white font-bold hover:text-rose-300 transition-colors flex items-center gap-2 text-left">
                      <span>{t.CONTACT.viewEngineeringCV}</span>
                      <i className="fas fa-file-pdf"></i>
                   </button>
                </div>
                <div className="flex gap-3">
                    <SocialLink href="https://github.com/saja-abo-hassn" icon="fa-github" label="GitHub" />
                    <SocialLink href="https://linkedin.com/in/saja-abo-hassn-259545374" icon="fa-linkedin" label="LinkedIn" />
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
