import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
  const { t } = useLocalization();
  
  return (
    <footer className="py-20 border-t border-white/5 bg-slate-950">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-2xl font-black text-white tracking-tighter">
          Z4<span className="text-sky-500">DEV</span>
        </div>
        
        <div className="text-slate-600 font-bold text-xs uppercase tracking-[0.3em]">
          {t.FOOTER.copyright}
        </div>

        <div className="flex gap-8">
           <a href="https://github.com/z4dev" className="text-slate-500 hover:text-white transition-all transform hover:scale-125"><i className="fab fa-github text-xl"></i></a>
           <a href="https://linkedin.com/in/z4dev" className="text-slate-500 hover:text-sky-500 transition-all transform hover:scale-125"><i className="fab fa-linkedin text-xl"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;