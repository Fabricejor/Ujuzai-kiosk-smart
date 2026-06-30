"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { useTranslation } from '@/hooks/useTranslation';

// ─── Bento Grid Pattern Components ──────────────────────────────────

// Pattern 1: Professionnel — Classic 2-column with colored sidebar
const ProfessionnelPattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5">
    {/* Sidebar */}
    <div className={`w-[30%] h-full flex flex-col gap-1 p-1.5 transition-colors duration-300 ${
      isSelected ? 'bg-petrol dark:bg-petrol/80' : 'bg-petrol/20 dark:bg-petrol/15'
    }`}>
      {/* Avatar circle */}
      <div className={`w-5 h-5 rounded-full mx-auto mt-0.5 transition-colors duration-300 ${
        isSelected ? 'bg-white/30' : 'bg-white/50 dark:bg-white/10'
      }`} />
      {/* Sidebar lines */}
      {[...Array(4)].map((_, i) => (
        <div key={i} className={`w-full h-[3px] rounded-full mt-0.5 transition-colors duration-300 ${
          isSelected ? 'bg-white/25' : 'bg-white/40 dark:bg-white/8'
        }`} />
      ))}
    </div>
    {/* Content */}
    <div className="flex-1 p-1.5 flex flex-col gap-1">
      {/* Header line */}
      <div className={`w-[70%] h-[4px] rounded-full transition-colors duration-300 ${
        isSelected ? 'bg-gold/60' : 'bg-gray-200 dark:bg-white/10'
      }`} />
      {/* Content lines */}
      {[...Array(3)].map((_, i) => (
        <div key={i} className="w-full h-[3px] rounded-full bg-gray-100 dark:bg-white/5" />
      ))}
      <div className="w-[60%] h-[3px] rounded-full bg-gray-100 dark:bg-white/5" />
      {/* Section */}
      <div className={`w-[50%] h-[4px] rounded-full mt-1 transition-colors duration-300 ${
        isSelected ? 'bg-gold/60' : 'bg-gray-200 dark:bg-white/10'
      }`} />
      {[...Array(2)].map((_, i) => (
        <div key={i} className="w-full h-[3px] rounded-full bg-gray-100 dark:bg-white/5" />
      ))}
    </div>
  </div>
);

// Pattern 2: Créatif — Asymmetric with bold header block
const CreatifPattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex flex-col bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5">
    {/* Large header block */}
    <div className={`w-full h-[35%] flex items-center gap-1.5 px-2 transition-colors duration-300 ${
      isSelected ? 'bg-gradient-to-r from-gold/50 to-gold/20' : 'bg-gold/10 dark:bg-gold/5'
    }`}>
      <div className={`w-5 h-5 rounded-full shrink-0 transition-colors duration-300 ${
        isSelected ? 'bg-white/50' : 'bg-gold/20 dark:bg-gold/10'
      }`} />
      <div className="flex flex-col gap-0.5 flex-1">
        <div className={`w-[70%] h-[3px] rounded-full transition-colors duration-300 ${
          isSelected ? 'bg-white/60' : 'bg-gold/25 dark:bg-gold/10'
        }`} />
        <div className={`w-[50%] h-[2px] rounded-full transition-colors duration-300 ${
          isSelected ? 'bg-white/40' : 'bg-gold/15 dark:bg-gold/8'
        }`} />
      </div>
    </div>
    {/* 2x2 content grid */}
    <div className="flex-1 grid grid-cols-2 gap-1 p-1.5">
      <div className={`rounded p-1 transition-colors duration-300 ${
        isSelected ? 'bg-petrol/10 dark:bg-petrol/10' : 'bg-gray-50 dark:bg-white/3'
      }`}>
        <div className="w-[80%] h-[3px] rounded-full bg-gray-200/80 dark:bg-white/8 mb-0.5" />
        <div className="w-full h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
        <div className="w-[60%] h-[2px] rounded-full bg-gray-100 dark:bg-white/4 mt-0.5" />
      </div>
      <div className={`rounded p-1 transition-colors duration-300 ${
        isSelected ? 'bg-gold/10' : 'bg-gray-50 dark:bg-white/3'
      }`}>
        <div className="w-[70%] h-[3px] rounded-full bg-gray-200/80 dark:bg-white/8 mb-0.5" />
        <div className="w-full h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
      </div>
      <div className="rounded p-1 bg-gray-50 dark:bg-white/3 col-span-2">
        <div className="w-[40%] h-[3px] rounded-full bg-gray-200/80 dark:bg-white/8 mb-0.5" />
        <div className="w-full h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
        <div className="w-[80%] h-[2px] rounded-full bg-gray-100 dark:bg-white/4 mt-0.5" />
      </div>
    </div>
  </div>
);

// Pattern 3: Minimaliste — Clean lines, lots of whitespace
const MinimalistePattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex flex-col bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 p-2">
    {/* Name centered */}
    <div className="flex flex-col items-center gap-0.5 mb-1.5">
      <div className={`w-[55%] h-[4px] rounded-full transition-colors duration-300 ${
        isSelected ? 'bg-petrol/50 dark:bg-petrol/40' : 'bg-gray-200 dark:bg-white/10'
      }`} />
      <div className="w-[35%] h-[2px] rounded-full bg-gray-100 dark:bg-white/5" />
    </div>
    {/* Thin separator */}
    <div className={`w-full h-px mb-1.5 transition-colors duration-300 ${
      isSelected ? 'bg-petrol/20 dark:bg-petrol/15' : 'bg-gray-100 dark:bg-white/5'
    }`} />
    {/* Clean content lines */}
    <div className="flex flex-col gap-1 flex-1">
      <div className="w-[40%] h-[3px] rounded-full bg-gray-150 dark:bg-white/8" />
      <div className="w-full h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
      <div className="w-[85%] h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
      <div className="mt-1 w-[45%] h-[3px] rounded-full bg-gray-150 dark:bg-white/8" />
      <div className="w-full h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
      <div className="w-[70%] h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
    </div>
  </div>
);

// Pattern 4: Technique — Structured 3-col grid with sidebar
const TechniquePattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5">
    {/* Left sidebar with icons */}
    <div className={`w-[25%] h-full flex flex-col items-center gap-1.5 py-1.5 transition-colors duration-300 ${
      isSelected ? 'bg-petrol/15 dark:bg-petrol/10' : 'bg-gray-50 dark:bg-white/3'
    }`}>
      {[...Array(4)].map((_, i) => (
        <div key={i} className={`w-4 h-4 rounded transition-colors duration-300 ${
          i === 0 && isSelected ? 'bg-gold/40' : 'bg-gray-200/80 dark:bg-white/8'
        }`} />
      ))}
    </div>
    {/* Main content - 2 columns */}
    <div className="flex-1 p-1.5 flex flex-col gap-1">
      {/* Header */}
      <div className={`w-full h-[5px] rounded transition-colors duration-300 ${
        isSelected ? 'bg-gradient-to-r from-petrol/30 to-gold/30' : 'bg-gray-100 dark:bg-white/5'
      }`} />
      {/* 2-col grid content */}
      <div className="grid grid-cols-2 gap-1 flex-1">
        <div className="flex flex-col gap-0.5">
          <div className="w-[80%] h-[3px] rounded-full bg-gray-200/80 dark:bg-white/8" />
          <div className="w-full h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
          <div className="w-[60%] h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="w-[70%] h-[3px] rounded-full bg-gray-200/80 dark:bg-white/8" />
          <div className="w-full h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
          <div className="w-[50%] h-[2px] rounded-full bg-gray-100 dark:bg-white/4" />
        </div>
      </div>
      {/* Bottom bar */}
      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(3)].map((_, i) => (
          <div key={i} className={`h-[4px] rounded transition-colors duration-300 ${
            i === 0 && isSelected ? 'bg-gold/30' : 'bg-gray-100 dark:bg-white/5'
          }`} />
        ))}
      </div>
    </div>
  </div>
);

// ─── Main Component ─────────────────────────────────────────────────

interface TemplatePhaseProps {
  onSelect: (templateId: string) => void;
  selectedTemplate?: string;
}

export const TemplatePhase: React.FC<TemplatePhaseProps> = ({
  onSelect,
  selectedTemplate,
}) => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<string>(selectedTemplate || 'professionnel');

  const templates = [
    {
      id: 'professionnel',
      name: t('Professionnel'),
      description: t('Modèle classique et élégant'),
      Pattern: ProfessionnelPattern,
    },
    {
      id: 'creatif',
      name: t('Créatif'),
      description: t('Modèle moderne et original'),
      Pattern: CreatifPattern,
    },
    {
      id: 'minimaliste',
      name: t('Minimaliste'),
      description: t('Modèle simple et épuré'),
      Pattern: MinimalistePattern,
    },
    {
      id: 'technique',
      name: t('Technique'),
      description: t('Idéal pour les profils tech'),
      Pattern: TechniquePattern,
    },
  ];

  const handleSelect = (id: string) => {
    setSelected(id);
    onSelect(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col w-full h-full"
    >
      {/* Header — compact */}
      <div className="shrink-0 mb-3 mt-0">
        <motion.h2
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg font-extrabold text-petrol dark:text-gray-100 leading-tight"
        >
          {t('Choisissez votre modèle de CV')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[11px] text-gray-400 dark:text-gray-500 font-medium mt-0.5"
        >
          {t('Sélectionnez le style qui vous représente le mieux')}
        </motion.p>
      </div>

      {/* Template Cards — scrollable */}
      <div className="flex-1 overflow-y-auto scroll-smooth min-h-0 pb-2">
        <div className="flex flex-col gap-2.5 w-[95%] mx-auto">
          {templates.map((template, i) => {
            const isSelected = selected === template.id;

            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <GlassButton
                  as="div"
                  size="none"
                  glassColor="oklch(from var(--background) l c h / 60%)"
                  className={`rounded-[18px] h-auto w-full text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-2 border-gold dark:border-gold/70 shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                      : 'border border-gray-100/40 dark:border-white/10 hover:border-gray-200 dark:hover:border-white/15'
                  }`}
                  contentClassName="flex items-center w-full px-3 py-3 gap-3"
                  onClick={() => handleSelect(template.id)}
                >
                  {/* Bento Grid Preview */}
                  <div className={`w-16 h-[72px] shrink-0 rounded-lg overflow-hidden transition-all duration-300 ${
                    isSelected ? 'shadow-sm' : ''
                  }`}>
                    <template.Pattern isSelected={isSelected} />
                  </div>

                  {/* Text */}
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className={`text-[13px] font-bold transition-colors duration-200 ${
                      isSelected
                        ? 'text-petrol dark:text-gold'
                        : 'text-petrol dark:text-gray-100'
                    }`}>
                      {template.name}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">
                      {template.description}
                    </span>
                  </div>

                  {/* Checkmark */}
                  <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-br from-gold to-amber-500 shadow-md'
                      : 'bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10'
                  }`}>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      >
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                      </motion.div>
                    )}
                  </div>
                </GlassButton>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
