"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "bn";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isBengali: boolean;
  /** Returns en or bn string; also accepts ReactNode for JSX interpolation */
  t: <T extends string | ReactNode>(en: T, bn: T) => T;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
  isBengali: false,
  t: <T extends string | ReactNode>(en: T, _bn: T) => en,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hijibusy_lang") as Language;
      if (saved === "en" || saved === "bn") {
        setLanguageState(saved);
        document.documentElement.lang = saved === "bn" ? "bn" : "en";
      }
    } catch {
      // LocalStorage unavailable in SSR or restricted context
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("hijibusy_lang", lang);
      document.documentElement.lang = lang === "bn" ? "bn" : "en";
    } catch {}
  };

  const toggleLanguage = () => setLanguage(language === "en" ? "bn" : "en");

  function t<T extends string | ReactNode>(en: T, bn: T): T {
    return language === "bn" ? bn : en;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, isBengali: language === "bn", t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
