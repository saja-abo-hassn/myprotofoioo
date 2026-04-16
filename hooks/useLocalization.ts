import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import * as en from '../locales/en';
import * as ar from '../locales/ar';

type Language = 'en' | 'ar';

const translations = { en, ar };

interface LocalizationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof en;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

// Determines the initial language synchronously to prevent a layout flicker
// on browsers with a non-default language preference (e.g., Arabic).
const getInitialLanguage = (): Language => {
  if (typeof window !== 'undefined') {
    const storedLang = localStorage.getItem('portfolio_lang');
    if (storedLang === 'en' || storedLang === 'ar') {
      return storedLang as Language;
    }

    if (navigator.language.startsWith('en')) {
      return 'en';
    }
  }
  return 'ar';
};

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize state with the correct language from the start.
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('portfolio_lang', language);
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: translations[language],
  }), [language]);

  // Using React.createElement as per existing file style to avoid JSX in a .ts file.
  return React.createElement(LocalizationContext.Provider, { value: value }, children);
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};