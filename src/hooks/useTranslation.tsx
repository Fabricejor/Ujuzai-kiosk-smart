"use client";

import React, { useState, useCallback, createContext, useContext } from "react";
import fr from "../locales/fr.json";
import en from "../locales/en.json";
import wo from "../locales/wo.json";

export type Language = "fr" | "en" | "wo";

const translations = { fr, en, wo };

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const TranslationProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>("fr");

  const t = useCallback((key: string, params?: Record<string, string | number>) => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key; // Return key if not found
      }
    }

    if (typeof value === 'string') {
        if (!params) return value;
        return Object.entries(params).reduce(
            (acc, [k, v]) => acc.replace(new RegExp(`{{${k}}}`, 'g'), String(v)),
            value
        );
    }
    return key;
  }, [language]);

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
};
