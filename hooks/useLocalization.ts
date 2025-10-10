import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
// FIX: The files locales/en.ts and locales/ar.ts were placeholders. They have been created with content, fixing these import errors.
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

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: translations[language],
  }), [language]);

  // FIX: Replaced JSX with React.createElement to prevent parsing errors in a .ts file.
  // JSX syntax is not supported in files with a .ts extension, causing TypeScript to misinterpret it as operators.
  return React.createElement(LocalizationContext.Provider, { value: value }, children);
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
