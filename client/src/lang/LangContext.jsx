import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useDesign } from '../designs/DesignContext';

const packs = import.meta.glob('./*/*/header.js', { eager: true });
const LangContext = createContext(null);

const HTML_LANG = {
  'np-en': 'en',
  np: 'np',
  en: 'en',
  cn: 'cn',
  th: 'th',
  vn: 'vn',
  ca: 'ca',
};

function readLang() {
  return localStorage.getItem('lang') || 'np-en';
}

export function LangProvider({ children }) {
  const { design } = useDesign();
  const [lang, setLangState] = useState(readLang);

  const setLang = useCallback((next) => {
    localStorage.setItem('lang', next);
    setLangState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang] || lang;
  }, [lang]);

  const value = useMemo(() => {
    const dict = packs[`./${design.id}/${lang}/header.js`]?.default
      || packs[`./${design.id}/np-en/header.js`]?.default
      || {};
    return {
      lang,
      setLang,
      t(key) {
        return dict[key] || key;
      },
    };
  }, [design.id, lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
