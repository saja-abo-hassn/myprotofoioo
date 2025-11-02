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

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  // Detect user's browser language on initial load
  useEffect(() => {
    const browserLang = navigator.language;
    if (browserLang.startsWith('ar')) {
      setLanguage('ar');
    }
    // The default state is 'en', so no 'else' is needed.
  }, []); // Empty dependency array ensures this runs only once on mount.

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: translations[language],
  }), [language]);

  // JSX syntax is not supported in files with a .ts extension, causing TypeScript to misinterpret it as operators.
  // Replaced JSX with React.createElement to prevent parsing errors.
  return React.createElement(LocalizationContext.Provider, { value: value }, children);
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
