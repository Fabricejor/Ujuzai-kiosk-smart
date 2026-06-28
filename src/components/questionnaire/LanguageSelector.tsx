"use client";

import React from 'react';
import { Language } from '@/hooks/useTranslation';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLanguage, onLanguageChange }) => {
  const languages: { code: Language; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'wo', label: 'WO' },
  ];

  return (
    <div className="flex gap-3 items-center justify-center mt-2 mb-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onLanguageChange(lang.code)}
          className={`px-4 py-1.5 rounded-xl text-sm font-bold transition-all duration-300 shadow-sm
            ${
              currentLanguage === lang.code
                ? 'bg-petrol text-white scale-105 shadow-md shadow-petrol/20 border border-petrol'
                : 'bg-white/40 dark:bg-black/40 text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-black/60 backdrop-blur-md border border-white/20 dark:border-white/10'
            }
          `}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};
