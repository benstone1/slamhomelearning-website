import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import strings from './strings';
import { worksheetTitles, videoTitles, languageNeutralPdfs } from './titles';
import spanishPdfs from './spanishPdfs.json';

const STORAGE_KEY = 'slam-language';
const LANGUAGES = ['en', 'es'];
const spanishPdfSet = new Set(spanishPdfs);

function initialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch (e) {
    // Storage can be unavailable (private mode, blocked cookies); fall through.
  }
  const browser = (typeof navigator !== 'undefined' && navigator.language) || '';
  return browser.toLowerCase().startsWith('es') ? 'es' : 'en';
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const setLang = (next) => {
      setLangState(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        // Ignore: the choice just won't be remembered.
      }
    };

    // t('key') or t('key', { name: value }) fills in {name} placeholders.
    const t = (key, vars) => {
      let text = strings[lang]?.[key] ?? strings.en[key] ?? key;
      if (vars) {
        Object.entries(vars).forEach(([name, v]) => {
          text = text.split(`{${name}}`).join(v);
        });
      }
      return text;
    };

    // Worksheet titles come from PDF filenames; show the Spanish title when there is one.
    const worksheetTitle = (filename) => {
      const name = (filename || '').trim().replace(/\.pdf$/i, '');
      return (lang === 'es' && worksheetTitles[name]) || name;
    };

    const videoTitle = (title) => {
      const name = (title || '').trim();
      return (lang === 'es' && videoTitles[name]) || name;
    };

    // Link to the Spanish PDF when one exists, otherwise to the English original.
    const pdfUrl = (folder, filename) => {
      const name = filename.trim().endsWith('.pdf') ? filename.trim() : `${filename.trim()}.pdf`;
      const useSpanish = lang === 'es' && spanishPdfSet.has(`${folder}/${name}`);
      return `/worksheets/${useSpanish ? 'es/' : ''}${folder}/${encodeURIComponent(name)}`;
    };

    // True when the Spanish site has to fall back to an English PDF that has words in it.
    const isEnglishOnly = (folder, filename) => {
      const name = filename.trim().endsWith('.pdf') ? filename.trim() : `${filename.trim()}.pdf`;
      const path = `${folder}/${name}`;
      return lang === 'es' && !spanishPdfSet.has(path) && !languageNeutralPdfs.includes(path);
    };

    return { lang, setLang, t, worksheetTitle, videoTitle, pdfUrl, isEnglishOnly };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
