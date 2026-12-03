import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Language, TranslationSchema, translations } from './translations';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationSchema;
}

const STORAGE_KEY = 'the_gallery_studio_lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted modes
  }

  const browserLang = (typeof navigator !== 'undefined' ? navigator.language : 'es').toLowerCase();
  return browserLang.startsWith('es') ? 'es' : 'en';
}

function updateMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(detectInitialLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.seo.title;
    updateMetaTag('meta[name="description"]', t.seo.description);
    updateMetaTag('meta[property="og:title"]', t.seo.title);
    updateMetaTag('meta[property="og:description"]', t.seo.description);
    updateMetaTag('meta[property="og:locale"]', t.seo.ogLocale);
  }, [language, t]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
