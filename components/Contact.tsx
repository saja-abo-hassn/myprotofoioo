import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-12 text-center relative">
      {title}
      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></span>
    </h2>
  );

const ContactInfoItem: React.FC<{icon: string, title: string, value: string, href?: string}> = ({icon, title, value, href}) => (
    <div className="flex items-center gap-4 glass-card p-4">
        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900/50 flex items-center justify-center border-2 border-slate-200 dark:border-slate-700 flex-shrink-0">
            <i className={`fas ${icon} text-sky-500 dark:text-sky-400 text-2xl`}></i>
        </div>
        <div className="text-left">
            <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-base">{title}</h4>
            {href ? (
                <a href={href} className="text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors break-all text-sm">{value}</a>
            ) : (
                <p className="text-slate-600 dark:text-slate-300 break-all text-sm">{value}</p>
            )}
        </div>
    </div>
);

const SocialLink: React.FC<{href: string, icon: string, label: string}> = ({href, icon, label}) => (
     <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-16 h-16 flex items-center justify-center glass-card text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300 transform hover:scale-110">
        <i className={`fab ${icon} text-2xl`}></i>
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
    const email = 'izzedeenalfarra123@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      setCopySuccess(t.CONTACT.emailCopied);
      setTimeout(() => setCopySuccess(''), 2000);
    }, (err) => {
      console.error('Could not copy email: ', err);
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
      const response = await fetch('https://api-izzedeenalfarra.onrender.com/api/v1/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success' });
      } else if (response.status === 429) {
        setStatus({ type: 'error', apiMessage: data.message, messageKey: 'rateLimitMessage' });
      } else {
        setStatus({ type: 'error', apiMessage: data.message, messageKey: 'errorMessage' });
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setStatus({ type: 'error', messageKey: 'errorMessage' });
    }
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      // Use form's built-in submit which triggers the onSubmit handler
      e.currentTarget.form?.requestSubmit();
    }
  };
  
  const baseInputStyles = "peer w-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-300 dark:border-slate-600 rounded-lg py-3 text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 transition-all duration-300";

  return (
    <>
      <section id="contact" className="py-24 section-animate">
        <div className="container mx-auto px-6">
          <SectionTitle title={t.CONTACT.getInTouch} />
          <p className="text-slate-600 dark:text-slate-300 mb-16 text-lg text-center max-w-3xl mx-auto">
              {t.CONTACT.description}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-3">
              <div className="glass-card p-6 md:p-8">
                {status.type === 'success' ? (
                   <div className="text-center py-8 flex flex-col items-center justify-center min-h-[500px] animate-fade-in-up">
                      <div className="w-20 h-20 rounded-full bg-teal-500/10 flex items-center justify-center mb-6 border-2 border-teal-500/30">
                          <i className="fas fa-paper-plane text-4xl text-teal-500"></i>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t.CONTACT.form.successTitle}</h3>
                      <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-xs mx-auto">{t.CONTACT.form.successMessage}</p>
                      <button
                          onClick={resetForm}
                          className="bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-100 font-bold py-3 px-8 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
                      >
                          {t.CONTACT.form.sendAnotherButton}
                      </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold text-center mb-8 text-slate-900 dark:text-slate-100">{t.CONTACT.form.title}</h3>
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Name Input */}
                        <div className="relative">
                          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={`${baseInputStyles} px-4 pl-11`} placeholder=" " required />
                          <label htmlFor="name" className="absolute text-slate-500 dark:text-slate-400 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] rtl:origin-[100%] start-11 peer-focus:text-sky-500 peer-focus:dark:text-sky-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">{t.CONTACT.form.nameLabel}</label>
                          <i className="fas fa-user absolute top-3.5 left-4 text-slate-400 peer-focus:text-sky-500 peer-focus:dark:text-sky-400 transition-colors duration-300 pointer-events-none"></i>
                        </div>
                        {/* Email Input */}
                        <div className="relative">
                          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={`${baseInputStyles} px-4 pl-11`} placeholder=" " required />
                          <label htmlFor="email" className="absolute text-slate-500 dark:text-slate-400 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] rtl:origin-[100%] start-11 peer-focus:text-sky-500 peer-focus:dark:text-sky-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">{t.CONTACT.form.emailLabel}</label>
                          <i className="fas fa-envelope absolute top-3.5 left-4 text-slate-400 peer-focus:text-sky-500 peer-focus:dark:text-sky-400 transition-colors duration-300 pointer-events-none"></i>
                        </div>
                      </div>
                      {/* Subject Select */}
                      <div className="relative">
                        <select
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className={`${baseInputStyles} px-4 pl-11 appearance-none cursor-pointer truncate ${!formData.subject ? 'text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-slate-200'}`}
                            required
                        >
                            <option value="" disabled>
                              {t.CONTACT.form.subjectPlaceholder}
                            </option>
                            {t.CONTACT.form.subjectOptions.map((option) => (
                                <option key={option.value} value={option.label}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <i className="fas fa-pen absolute top-3.5 left-4 text-slate-400 peer-focus:text-sky-500 peer-focus:dark:text-sky-400 transition-colors duration-300 pointer-events-none"></i>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                            <i className="fas fa-chevron-down text-xs"></i>
                        </div>
                      </div>
                      {/* Message Input */}
                      <div>
                        <div className="relative">
                            <textarea id="message" name="message" value={formData.message} onChange={handleChange} onKeyDown={handleTextareaKeyDown} rows={5} className={`${baseInputStyles} px-4 pl-11 pt-3`} placeholder=" " required></textarea>
                            <label htmlFor="message" className="absolute text-slate-500 dark:text-slate-400 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] rtl:origin-[100%] start-11 peer-focus:text-sky-500 peer-focus:dark:text-sky-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">{t.CONTACT.form.messageLabel}</label>
                            <i className="fas fa-comment-dots absolute top-4 left-4 text-slate-400 peer-focus:text-sky-500 peer-focus:dark:text-sky-400 transition-colors duration-300 pointer-events-none"></i>
                        </div>
                        <p className="text-xs text-slate-500 text-end px-2 mt-2">{t.CONTACT.form.messageHint}</p>
                      </div>

                      {status.type === 'error' && (
                        <div className="text-center p-3 rounded-lg text-sm bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-400">
                          {status.apiMessage || (status.messageKey && t.CONTACT.form[status.messageKey])}
                        </div>
                      )}

                      <div className="text-center pt-2">
                        <button type="submit" disabled={isLoading} className="bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-3 px-10 rounded-full w-full sm:w-auto hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20 disabled:opacity-50 disabled:cursor-not-allowed">
                           {isLoading ? (
                              <span className="flex items-center justify-center">
                                <i className="fas fa-spinner fa-spin me-3"></i>
                                {t.CONTACT.form.sendingButton}
                              </span>
                            ) : (
                              t.CONTACT.form.sendButton
                            )}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-slate-100">{t.CONTACT.infoTitle}</h3>
              
              <div className="relative glass-card p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900/50 flex items-center justify-center border-2 border-slate-200 dark:border-slate-700 flex-shrink-0">
                      <i className={`fas fa-envelope text-sky-500 dark:text-sky-400 text-2xl`}></i>
                  </div>
                  <div className="text-left flex-grow">
                      <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-base">{t.CONTACT.email}</h4>
                      <a href="mailto:izzedeenalfarra123@gmail.com" className="text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors break-all text-sm min-w-0">izzedeenalfarra123@gmail.com</a>
                      {copySuccess && <p className="text-sky-600 dark:text-sky-300 text-xs mt-1 transition-opacity duration-300 opacity-100">{copySuccess}</p>}
                  </div>
                  <button onClick={handleCopyEmail} className="flex-shrink-0 text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors text-lg p-2" aria-label="Copy email" title="Copy email">
                      <i className="far fa-copy"></i>
                  </button>
              </div>

              <ContactInfoItem icon="fa-phone" title={t.CONTACT.phone} value="+20 1018055912" href="tel:+201018055912"/>
              <ContactInfoItem icon="fa-map-marker-alt" title={t.CONTACT.location} value="Cairo, Egypt" />
              
              <div className="pt-4">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 text-center">{t.CONTACT.followMe}</h3>
                  <div className="flex justify-center gap-4">
                      <SocialLink href="https://github.com/z4dev" icon="fa-github" label="GitHub Profile" />
                      <SocialLink href="https://www.linkedin.com/in/z4dev" icon="fa-linkedin" label="LinkedIn Profile" />
                      <SocialLink href="https://discordapp.com/users/993778906010226749" icon="fa-discord" label="Discord Profile" />
                      <SocialLink href="https://www.instagram.com/z4dev" icon="fa-instagram" label="Instagram Profile" />
                  </div>
              </div>

              <div className="mt-6 text-center">
                  <button 
                    onClick={onOpenCvModal}
                    className="block w-full bg-transparent text-sky-600 dark:text-sky-400 font-bold py-3 px-8 rounded-full border-2 border-sky-600 dark:border-sky-400 hover:bg-sky-500/10 dark:hover:bg-sky-400/10 transition-all duration-300 transform hover:scale-105"
                  >
                  {t.CONTACT.viewCV}
                  </button>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;