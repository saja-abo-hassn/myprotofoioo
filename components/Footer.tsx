import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
  const { t } = useLocalization();
  
  return (
    <footer className="py-20 border-t border-rose-500/10 bg-gradient-to-b from-slate-950 to-slate-950/80">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-2xl font-black tracking-tighter text-white flex items-center" dir="ltr" style={{ direction: 'ltr', unicodeBidi: 'bidi-override' }}>
          Eng.<span className="text-rose-300 transition-colors duration-700 mx-0.5">SAJA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose-300 ml-1 animate-pulse"></span>
        </div>
        
        <div className="text-slate-600 font-bold text-xs uppercase tracking-[0.3em]">
          {t.FOOTER.copyright}
        </div>

        <div className="flex gap-8">
           <a href="https://github.com/saja-abo-hassn" className="text-slate-500 hover:text-white transition-all transform hover:scale-125"><i className="fab fa-github text-xl"></i></a>
           <a href="https://linkedin.com/in/saja-abo-hassn-259545374" className="text-slate-500 hover:text-rose-500 transition-all transform hover:scale-125"><i className="fab fa-linkedin text-xl"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;