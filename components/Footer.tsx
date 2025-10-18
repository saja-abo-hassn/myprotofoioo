import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
  const { t } = useLocalization();
  
  return (
    <footer className="mt-16 py-8 bg-slate-900/40 backdrop-blur-lg border-t border-white/15">
      <div className="container mx-auto px-6 text-center text-slate-400">
        <p>{t.FOOTER.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;