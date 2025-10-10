import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
  const { t } = useLocalization();
  
  return (
    <footer className="border-t border-white/10 py-6 mt-16">
      <div className="container mx-auto px-6 text-center text-slate-400">
        <p>{t.FOOTER.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;