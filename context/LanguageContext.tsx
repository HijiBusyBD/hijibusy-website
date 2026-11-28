"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "bn";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isBengali: boolean;
  t: (en: string, bn: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
  isBengali: false,
  t: (en: string, bn: string) => en,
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
      // LocalStorage unavailable in SSR or restricted iframe
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("hijibusy_lang", lang);
      // Keep the html[lang] attribute in sync for screen readers and SEO.
      document.documentElement.lang = lang === "bn" ? "bn" : "en";
    } catch {}
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "bn" : "en");
  };

  const t = (en: string, bn: string) => (language === "bn" ? bn : en);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isBengali: language === "bn",
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
