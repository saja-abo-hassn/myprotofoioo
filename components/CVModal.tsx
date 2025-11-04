import React, { useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLocalization();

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
        className="glass-card w-full max-w-4xl h-full max-h-[90vh] rounded-2xl flex flex-col overflow-hidden"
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

          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close CV"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </header>

        <main className="flex-1 overflow-hidden">
            <div className="w-full h-full bg-slate-800 p-1">
                 <iframe 
                    src="https://drive.google.com/file/d/1Q62e1fiW8rlIoHNzHuB-pK2Dw2OwMaZm/preview"
                    className="w-full h-full border-0 rounded-lg"
                    title={t.CV_MODAL.pdfPreviewTitle}
                    aria-label={t.CV_MODAL.pdfPreviewTitle}
                 ></iframe>
            </div>
        </main>

        <footer className="flex-shrink-0 p-4 border-t border-white/10 flex items-center justify-center">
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