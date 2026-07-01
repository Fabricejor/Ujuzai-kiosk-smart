"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, User, Phone, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { SummaryBlock } from './SummaryBlock';
import { useTranslation } from '@/hooks/useTranslation';

interface VerificationSectionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
}

const VerificationSection: React.FC<VerificationSectionProps> = ({ title, isOpen, onToggle, children }) => {
  return (
    <div className="w-[95%] mx-auto mb-2 relative isolate overflow-hidden bg-white/60 dark:bg-white/[0.07] border border-white/40 dark:border-white/[0.12] backdrop-blur-xl rounded-2xl shadow-sm shrink-0">
      {/* Liquid glass inner highlight — top edge reflex */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 dark:via-white/10 to-transparent pointer-events-none rounded-[inherit]" />

      {/* Inner glass sheen — subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 dark:from-white/[0.03] to-transparent pointer-events-none rounded-[inherit] -z-10" />

      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/30 dark:hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-petrol dark:bg-petrol flex items-center justify-center shrink-0 shadow-sm">
            <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          </div>
          <span className="text-[14px] font-bold text-petrol dark:text-gray-100">
            {title}
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 pt-1 border-t border-gray-100 dark:border-white/5 flex flex-col gap-2">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface VerificationPhaseProps {
  answers: Record<number, string>;
  onSaveAnswer: (step: number, val: string) => void;
}

export const VerificationPhase: React.FC<VerificationPhaseProps> = ({ answers, onSaveAnswer }) => {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection(prev => prev === id ? null : id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col w-full h-full pb-4"
    >
      {/* Header */}
      <div className="text-center mb-5 mt-2 shrink-0 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-extrabold text-petrol dark:text-gray-100 mb-2"
        >
          {t('Vérification finale')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm font-medium text-gray-500 dark:text-gray-400"
          dangerouslySetInnerHTML={{ __html: t("Nous vérifions que tout est parfait<br />avant la génération") }}
        />
      </div>

      <div className="flex-1 overflow-y-auto w-full scroll-smooth flex flex-col items-center pb-20">
        <VerificationSection
          title={t('Informations personnelles')}
          isOpen={openSection === 'infos'}
          onToggle={() => toggleSection('infos')}
        >
          <SummaryBlock icon={User} label={t('Nom complet')} value={answers[1]} onSave={(val) => onSaveAnswer(1, val)} />
          <SummaryBlock icon={Phone} label={t('Téléphone')} value={answers[2]} onSave={(val) => onSaveAnswer(2, val)} />
          <SummaryBlock icon={MapPin} label={t('Localisation')} value={answers[3]} onSave={(val) => onSaveAnswer(3, val)} />
        </VerificationSection>

        <VerificationSection
          title={t('Expérience professionnelle')}
          isOpen={openSection === 'exp'}
          onToggle={() => toggleSection('exp')}
        >
          <SummaryBlock icon={Briefcase} label={t('Profession')} value={answers[5]} onSave={(val) => onSaveAnswer(5, val)} />
        </VerificationSection>

        <VerificationSection
          title={t('Formation')}
          isOpen={openSection === 'edu'}
          onToggle={() => toggleSection('edu')}
        >
          <SummaryBlock icon={GraduationCap} label={t('Dernier diplôme')} value={answers[4]} onSave={(val) => onSaveAnswer(4, val)} />
        </VerificationSection>

        {/* Static sections with no inputs for demo purposes */}
        <VerificationSection
          title={t('Compétences')}
          isOpen={openSection === 'skills'}
          onToggle={() => toggleSection('skills')}
        >
          <div className="p-3 text-[13px] text-gray-500 font-medium bg-gray-50 dark:bg-white/5 rounded-xl text-center">
            {t('Vos compétences ont été extraites et optimisées par l\'IA.')}
          </div>
        </VerificationSection>

        <VerificationSection
          title={t('Mise en page')}
          isOpen={openSection === 'layout'}
          onToggle={() => toggleSection('layout')}
        >
          <div className="p-3 text-[13px] text-gray-500 font-medium bg-gray-50 dark:bg-white/5 rounded-xl text-center">
            {t('Structure du modèle appliquée avec succès.')}
          </div>
        </VerificationSection>

        <VerificationSection
          title={t('Optimisation ATS')}
          isOpen={openSection === 'ats'}
          onToggle={() => toggleSection('ats')}
        >
          <div className="p-3 text-[13px] text-gray-500 font-medium bg-gray-50 dark:bg-white/5 rounded-xl text-center">
            {t('Mots-clés pertinents intégrés pour les systèmes de recrutement.')}
          </div>
        </VerificationSection>

        <VerificationSection
          title={t('Relecture IA')}
          isOpen={openSection === 'relecture'}
          onToggle={() => toggleSection('relecture')}
        >
          <div className="p-3 text-[13px] text-gray-500 font-medium bg-gray-50 dark:bg-white/5 rounded-xl text-center">
            {t('Orthographe et grammaire vérifiées.')}
          </div>
        </VerificationSection>

      </div>
    </motion.div>
  );
};
