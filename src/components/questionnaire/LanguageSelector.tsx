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
    <div className="flex gap-2 items-center justify-center mt-2 mb-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onLanguageChange(lang.code)}
          className={`px-5 py-1.5 rounded-full text-sm font-bold transition-all duration-300
            ${
              currentLanguage === lang.code
                ? 'bg-petrol dark:bg-gold text-white dark:text-black shadow-md scale-105'
                : 'bg-white/60 dark:bg-white/8 text-gray-600 dark:text-gray-400 hover:bg-white/80 dark:hover:bg-white/12 backdrop-blur-sm border border-gray-200/60 dark:border-white/10'
            }
          `}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};
