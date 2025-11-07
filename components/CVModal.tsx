import React, { useEffect, useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLocalization();
  const [isPdfLoading, setIsPdfLoading] = useState(true);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      // Reset loading state each time the modal opens
      setIsPdfLoading(true);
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
        <header className="flex-shrink-0 p-3 sm:p-4 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <img 
                src="https://res.cloudinary.com/da7it6zox/image/upload/w_96,h_96,c_fill,g_face,f_auto,q_auto/v1760084789/heroSection_a91vk1.png"
                alt={t.HERO.name}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-slate-700 flex-shrink-0"
              />
              <div className="min-w-0">
                  <h2 id="cv-title" className="text-base sm:text-xl font-bold text-white truncate">{t.HERO.name}</h2>
                  <p className="text-slate-400 text-xs sm:text-sm truncate">Backend Web Developer | Node.js Developer</p>
              </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0 flex items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close CV"
          >
            <i className="fas fa-times text-lg sm:text-xl"></i>
          </button>
        </header>

        <main className="flex-1 bg-slate-900 overflow-auto relative">
                 {isPdfLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-slate-400 bg-slate-900 z-10">
                        <i className="fas fa-spinner fa-spin text-4xl mb-4 text-sky-400"></i>
                        <p>{t.CV_MODAL.loading}</p>
                    </div>
                 )}
                 <iframe 
                    src="https://drive.google.com/file/d/1Q62e1fiW8rlIoHNzHuB-pK2Dw2OwMaZm/preview"
                    className={`w-full h-full border-0 transition-opacity duration-300 ${isPdfLoading ? 'opacity-0' : 'opacity-100'}`}
                    title={t.CV_MODAL.pdfPreviewTitle}
                    aria-label={t.CV_MODAL.pdfPreviewTitle}
                    onLoad={() => setIsPdfLoading(false)}
                 ></iframe>
        </main>

        <footer className="flex-shrink-0 p-3 sm:p-4 border-t border-white/10 flex items-center justify-center">
            <a 
              href="https://drive.google.com/file/d/1Q62e1fiW8rlIoHNzHuB-pK2Dw2OwMaZm/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              download="Izzedeen_Alfarra_CV.pdf"
              className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-2.5 px-6 rounded-full hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20 inline-flex items-center justify-center gap-2"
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