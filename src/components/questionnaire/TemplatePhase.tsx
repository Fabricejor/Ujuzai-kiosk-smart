"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles, Palette } from 'lucide-react';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { useTranslation } from '@/hooks/useTranslation';

// ─── Bento Grid Pattern Components ──────────────────────────────────

// User Avatar SVG for high fidelity
const MiniAvatar = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full text-white/70" fill="currentColor">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
  </svg>
);

// Pattern 1: Professionnel — Classic 2-column with colored sidebar
const ProfessionnelPattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex bg-[#f8fafc] dark:bg-[#0f172a] border border-gray-100 dark:border-white/5 transition-all">
    {/* Left Sidebar */}
    <div className={`w-[32%] h-full flex flex-col gap-3 p-2.5 transition-colors duration-300 ${
      isSelected ? 'bg-[#0E5A6F] dark:bg-[#083a48]' : 'bg-[#0E5A6F]/20 dark:bg-[#0E5A6F]/10'
    }`}>
      {/* Avatar circle */}
      <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center p-1 transition-colors duration-300 ${
        isSelected ? 'bg-white/15' : 'bg-[#0E5A6F]/30 dark:bg-white/10'
      }`}>
        <MiniAvatar />
      </div>

      {/* Sidebar Section 1 */}
      <div className="flex flex-col gap-1.5 mt-1">
        <div className={`w-10 h-1.5 rounded-full transition-colors duration-300 ${
          isSelected ? 'bg-[#D4AF37]' : 'bg-[#0E5A6F]/40'
        }`} />
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`w-full h-1 rounded-full transition-colors duration-300 ${
            isSelected ? 'bg-white/30' : 'bg-gray-300 dark:bg-white/5'
          }`} />
        ))}
      </div>

      {/* Sidebar Section 2 */}
      <div className="flex flex-col gap-1.5 mt-1">
        <div className={`w-8 h-1.5 rounded-full transition-colors duration-300 ${
          isSelected ? 'bg-[#D4AF37]' : 'bg-[#0E5A6F]/40'
        }`} />
        {[...Array(3)].map((_, i) => (
          <div key={i} className={`w-full h-1 rounded-full transition-colors duration-300 ${
            isSelected ? 'bg-white/30' : 'bg-gray-300 dark:bg-white/5'
          }`} />
        ))}
      </div>
    </div>

    {/* Main Content Area */}
    <div className="flex-1 p-3.5 flex flex-col gap-3.5">
      {/* Name and Title Header */}
      <div className="flex flex-col gap-1.5 border-b border-gray-100 dark:border-white/5 pb-2">
        <div className={`w-[60%] h-3 rounded transition-colors duration-300 ${
          isSelected ? 'bg-[#0E5A6F] dark:bg-[#0c4d5f]' : 'bg-gray-300 dark:bg-white/10'
        }`} />
        <div className={`w-[40%] h-2 rounded transition-colors duration-300 ${
          isSelected ? 'bg-[#D4AF37]/80' : 'bg-gray-200 dark:bg-white/5'
        }`} />
      </div>

      {/* Section 1: Expérience */}
      <div className="flex flex-col gap-2">
        <div className={`w-[25%] h-2 rounded transition-colors duration-300 ${
          isSelected ? 'bg-[#D4AF37]' : 'bg-gray-300 dark:bg-white/10'
        }`} />
        
        {/* Experience Item 1 */}
        <div className="flex flex-col gap-1 pl-1">
          <div className="w-[50%] h-1.5 rounded bg-gray-400/70 dark:bg-white/20" />
          <div className="w-full h-1 rounded bg-gray-250 dark:bg-white/5" />
          <div className="w-[90%] h-1 rounded bg-gray-250 dark:bg-white/5" />
        </div>

        {/* Experience Item 2 */}
        <div className="flex flex-col gap-1 pl-1 mt-1">
          <div className="w-[45%] h-1.5 rounded bg-gray-400/70 dark:bg-white/20" />
          <div className="w-full h-1 rounded bg-gray-250 dark:bg-white/5" />
        </div>
      </div>

      {/* Section 2: Éducation */}
      <div className="flex flex-col gap-2">
        <div className={`w-[25%] h-2 rounded transition-colors duration-300 ${
          isSelected ? 'bg-[#D4AF37]' : 'bg-gray-300 dark:bg-white/10'
        }`} />
        <div className="flex flex-col gap-1 pl-1">
          <div className="w-[70%] h-1.5 rounded bg-gray-400/70 dark:bg-white/20" />
          <div className="w-[85%] h-1 rounded bg-gray-250 dark:bg-white/5" />
        </div>
      </div>
    </div>
  </div>
);

// Pattern 2: Créatif — Asymmetric with bold header block
const CreatifPattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex flex-col bg-[#fafaf9] dark:bg-[#1c1917] border border-gray-100 dark:border-white/5 transition-all">
    {/* Large header block */}
    <div className={`w-full h-[28%] flex items-center gap-3 px-3 transition-colors duration-300 ${
      isSelected ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C158] dark:from-[#bfa132] dark:to-[#d4b037]' : 'bg-[#D4AF37]/15 dark:bg-[#D4AF37]/5'
    }`}>
      {/* Avatar circle */}
      <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center p-0.5 transition-colors duration-300 ${
        isSelected ? 'bg-white/20' : 'bg-[#D4AF37]/30 dark:bg-[#D4AF37]/10'
      }`}>
        <MiniAvatar />
      </div>
      {/* Title */}
      <div className="flex flex-col gap-1 flex-1">
        <div className={`w-[55%] h-2.5 rounded transition-colors duration-300 ${
          isSelected ? 'bg-white' : 'bg-[#D4AF37] dark:bg-white/10'
        }`} />
        <div className={`w-[35%] h-1.5 rounded transition-colors duration-300 ${
          isSelected ? 'bg-white/75' : 'bg-[#0E5A6F]/60 dark:bg-[#0E5A6F]/20'
        }`} />
      </div>
    </div>

    {/* 2-column content grid */}
    <div className="flex-1 grid grid-cols-5 gap-2.5 p-3">
      {/* Left wider column */}
      <div className="col-span-3 flex flex-col gap-3">
        {/* Block 1 */}
        <div className={`rounded-lg p-2 transition-colors duration-300 ${
          isSelected ? 'bg-[#0E5A6F]/5 dark:bg-white/5' : 'bg-gray-100/50 dark:bg-white/3'
        }`}>
          <div className="w-[60%] h-2 rounded bg-[#0E5A6F] dark:bg-[#0E5A6F] mb-1.5" />
          <div className="w-full h-1 rounded bg-gray-300 dark:bg-white/5 mb-1" />
          <div className="w-[85%] h-1 rounded bg-gray-300 dark:bg-white/5" />
        </div>

        {/* Block 2 */}
        <div className={`rounded-lg p-2 transition-colors duration-300 ${
          isSelected ? 'bg-[#D4AF37]/5 dark:bg-white/5' : 'bg-gray-100/50 dark:bg-white/3'
        }`}>
          <div className="w-[50%] h-2 rounded bg-[#D4AF37] mb-1.5" />
          <div className="w-full h-1 rounded bg-gray-300 dark:bg-white/5 mb-1" />
          <div className="w-[70%] h-1 rounded bg-gray-300 dark:bg-white/5" />
        </div>
      </div>

      {/* Right narrower column */}
      <div className="col-span-2 flex flex-col gap-3">
        {/* Skills Bento Block */}
        <div className="rounded-lg p-2 bg-gray-100/30 dark:bg-white/3 flex-1 flex flex-col gap-1.5">
          <div className="w-[70%] h-1.5 rounded bg-gray-400 dark:bg-white/20 mb-1" />
          {/* Accent tags */}
          <div className="flex flex-wrap gap-1">
            <div className="px-1.5 py-0.5 rounded bg-[#0E5A6F] text-[4px] text-white">●</div>
            <div className="px-1.5 py-0.5 rounded bg-[#D4AF37] text-[4px] text-white">●</div>
            <div className="px-1.5 py-0.5 rounded bg-amber-500 text-[4px] text-white">●</div>
            <div className="px-1.5 py-0.5 rounded bg-emerald-600 text-[4px] text-white">●</div>
          </div>
          <div className="w-full h-1 rounded bg-gray-300 dark:bg-white/5 mt-1" />
          <div className="w-[80%] h-1 rounded bg-gray-300 dark:bg-white/5" />
        </div>
      </div>
    </div>
  </div>
);

// Pattern 3: Minimaliste — Clean lines, lots of whitespace
const MinimalistePattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex flex-col bg-white dark:bg-[#121212] border border-gray-100 dark:border-white/5 p-4 transition-all">
    {/* Name centered */}
    <div className="flex flex-col items-center gap-1 mb-3">
      <div className={`w-[50%] h-2.5 rounded transition-colors duration-300 ${
        isSelected ? 'bg-[#0E5A6F] dark:bg-white/80' : 'bg-gray-300 dark:bg-white/10'
      }`} />
      <div className="w-[30%] h-1.5 rounded bg-gray-200 dark:bg-white/5" />
    </div>

    {/* Thin separator */}
    <div className={`w-full h-[1px] mb-3 transition-colors duration-300 ${
      isSelected ? 'bg-gray-200 dark:bg-white/10' : 'bg-gray-150 dark:bg-white/5'
    }`} />

    {/* Clean content lines */}
    <div className="flex-1 flex flex-col gap-3">
      {/* Block 1 */}
      <div className="flex flex-col gap-1.5">
        <div className="w-[35%] h-2 rounded bg-gray-400/80 dark:bg-white/20" />
        <div className="w-full h-1 rounded bg-gray-200 dark:bg-white/4" />
        <div className="w-[90%] h-1 rounded bg-gray-200 dark:bg-white/4" />
      </div>

      {/* Block 2 */}
      <div className="flex flex-col gap-1.5">
        <div className="w-[30%] h-2 rounded bg-gray-400/80 dark:bg-white/20" />
        <div className="w-full h-1 rounded bg-gray-200 dark:bg-white/4" />
        <div className="w-[80%] h-1 rounded bg-gray-200 dark:bg-white/4" />
      </div>

      {/* Block 3 */}
      <div className="flex flex-col gap-1.5">
        <div className="w-[40%] h-2 rounded bg-gray-400/80 dark:bg-white/20" />
        <div className="w-full h-1 rounded bg-gray-200 dark:bg-white/4" />
      </div>
    </div>
  </div>
);

// Pattern 4: Technique — Structured 3-col grid with sidebar
const TechniquePattern = ({ isSelected }: { isSelected: boolean }) => (
  <div className="w-full h-full rounded-lg overflow-hidden flex bg-[#f1f5f9] dark:bg-[#0b0f19] border border-gray-100 dark:border-white/5 transition-all">
    {/* Left sidebar with icons */}
    <div className={`w-[22%] h-full flex flex-col items-center gap-3.5 py-3.5 transition-colors duration-300 ${
      isSelected ? 'bg-[#0f172a] dark:bg-[#030712]' : 'bg-gray-200 dark:bg-white/5'
    }`}>
      <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center p-0.5 shrink-0">
        <MiniAvatar />
      </div>

      {[...Array(4)].map((_, i) => (
        <div key={i} className={`w-5 h-5 rounded flex items-center justify-center transition-colors duration-300 ${
          i === 0 && isSelected ? 'bg-[#D4AF37]' : 'bg-gray-300 dark:bg-white/10'
        }`}>
          <div className="w-2.5 h-2.5 rounded-full bg-white/50" />
        </div>
      ))}
    </div>

    {/* Main content - 2 columns */}
    <div className="flex-1 p-3.5 flex flex-col gap-3.5">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <div className={`w-full h-3 rounded transition-colors duration-300 ${
          isSelected ? 'bg-gradient-to-r from-[#0E5A6F] to-[#D4AF37]' : 'bg-gray-300 dark:bg-white/10'
        }`} />
        <div className="w-[50%] h-1.5 rounded bg-gray-200 dark:bg-white/5" />
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
        {/* Col 1 */}
        <div className="rounded-lg border border-gray-200 dark:border-white/5 p-2 flex flex-col gap-1.5 bg-white/50 dark:bg-white/[0.02]">
          <div className="w-[75%] h-2 rounded bg-blue-500/80" />
          <div className="w-full h-1 rounded bg-gray-300 dark:bg-white/5" />
          <div className="w-[85%] h-1 rounded bg-gray-300 dark:bg-white/5" />
        </div>

        {/* Col 2 */}
        <div className="rounded-lg border border-gray-200 dark:border-white/5 p-2 flex flex-col gap-1.5 bg-white/50 dark:bg-white/[0.02]">
          <div className="w-[70%] h-2 rounded bg-emerald-500/80" />
          <div className="w-full h-1 rounded bg-gray-300 dark:bg-white/5" />
          <div className="w-[60%] h-1 rounded bg-gray-300 dark:bg-white/5" />
        </div>
      </div>

      {/* Bottom bar with tech pills */}
      <div className="flex gap-1 shrink-0">
        <div className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[5px] text-blue-500 font-bold uppercase">React</div>
        <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[5px] text-emerald-500 font-bold uppercase">Node</div>
        <div className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[5px] text-amber-500 font-bold uppercase">Python</div>
      </div>
    </div>
  </div>
);

// ─── Main Component ─────────────────────────────────────────────────

interface TemplatePhaseProps {
  onSelect: (templateId: string) => void;
  selectedTemplate?: string;
  onSubmit?: () => void;
  selectedColor?: string;
  onSelectColor?: (color: string) => void;
}

export const TemplatePhase: React.FC<TemplatePhaseProps> = ({
  onSelect,
  selectedTemplate,
  onSubmit,
  selectedColor = '#0E5A6F',
  onSelectColor,
}) => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<string>(selectedTemplate || 'professionnel');

  const colorPresets = [
    { name: t('Pétrole'), hex: '#0E5A6F' },
    { name: t('Doré'), hex: '#D4AF37' },
    { name: t('Ardoise'), hex: '#1E293B' },
    { name: t('Cobalt'), hex: '#3B82F6' },
    { name: t('Émeraude'), hex: '#059669' },
  ];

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
      <div className="shrink-0 mb-5 mt-0 text-left">
        <motion.h2
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-extrabold text-petrol dark:text-gray-100 leading-tight"
        >
          {t('Choisissez votre modèle de CV')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xs md:text-sm text-gray-400 dark:text-gray-500 font-medium mt-1"
        >
          {t('Sélectionnez le style qui vous représente le mieux.')}
        </motion.p>
      </div>

      {/* DESKTOP LAYOUT (>= lg) */}
      <div className="hidden lg:flex flex-col flex-1 min-h-0 justify-between">
        <div className="grid grid-cols-4 gap-6 w-full flex-1 min-h-0 mb-6">
          {templates.map((template, i) => {
            const isSelected = selected === template.id;

            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className="h-full flex flex-col"
              >
                <GlassButton
                  as="div"
                  size="none"
                  className={`rounded-2xl h-full w-full text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-2 border-gold dark:border-gold/70 shadow-[0_4px_20px_rgba(212,175,55,0.18)] scale-[1.02]'
                      : 'border border-white/40 dark:border-white/[0.12] hover:border-white/60 dark:hover:border-white/20'
                  }`}
                  contentClassName="flex flex-col h-full w-full p-4 gap-3 justify-between"
                  onClick={() => handleSelect(template.id)}
                >
                  {/* Large Bento Grid Preview (Portrait) */}
                  <div className={`w-full flex-1 min-h-0 rounded-xl overflow-hidden transition-all duration-300 relative ${
                    isSelected ? 'shadow-sm' : ''
                  }`}>
                    <template.Pattern isSelected={isSelected} />
                  </div>

                  {/* Card Info and Checkmark */}
                  <div className="flex items-center justify-between w-full shrink-0 min-h-[48px] text-left">
                    <div className="flex flex-col flex-1 min-w-0 pr-2">
                      <span className={`text-[15px] font-bold transition-colors duration-200 ${
                        isSelected
                          ? 'text-petrol dark:text-gold'
                          : 'text-petrol dark:text-gray-100'
                      }`}>
                        {template.name}
                      </span>
                      <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-1 leading-snug">
                        {template.description}
                      </span>
                    </div>

                    {/* Circular Checkmark */}
                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 border ${
                      isSelected
                        ? 'bg-gradient-to-br from-gold to-yellow-400 border-transparent shadow-md shadow-gold/20'
                        : 'bg-transparent border-gray-250 dark:border-white/10'
                    }`}>
                      {isSelected ? (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        >
                          <Check className="w-4.5 h-4.5 text-white" strokeWidth={3} />
                        </motion.div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-white/20 dark:bg-black/10" />
                      )}
                    </div>
                  </div>
                </GlassButton>
              </motion.div>
            );
          })}
        </div>

        {/* Color presets selection (Desktop) */}
        <div className="shrink-0 mb-4 flex flex-col gap-2 text-left">
          <span className="text-xs font-bold text-petrol dark:text-gray-250 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-petrol" /> {t('Choisissez la couleur de thème du modèle :')}
          </span>
          <div className="flex items-center gap-3 mt-1">
            {colorPresets.map((preset) => (
              <button
                key={preset.hex}
                onClick={() => onSelectColor?.(preset.hex)}
                className={`w-7 h-7 rounded-full transition-transform cursor-pointer border-2 hover:scale-115 flex items-center justify-center ${
                  selectedColor === preset.hex
                    ? 'border-petrol dark:border-white scale-105 shadow-sm'
                    : 'border-transparent shadow-sm'
                }`}
                style={{ backgroundColor: preset.hex }}
                title={preset.name}
              >
                {selectedColor === preset.hex && (
                  <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Bottom Section: Pourquoi ce choix ? & Continuer */}
        <div className="flex items-center justify-between gap-6 shrink-0 mt-2">
          {/* Info block: Pourquoi ce choix ? */}
          <div className="flex-1 relative isolate overflow-hidden rounded-[20px] border border-white/30 dark:border-white/[0.10] shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-4 pr-6 flex items-start gap-4">
            <div className="absolute inset-0 -z-10 bg-white/70 dark:bg-white/[0.04] backdrop-blur-xl" />
            <div className="w-10 h-10 rounded-xl bg-gold/10 dark:bg-gold/15 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-gold shrink-0 animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[14px] font-bold text-petrol dark:text-gray-200">
                {t('Pourquoi ce choix ?')}
              </span>
              <span className="text-[12px] font-medium text-gray-450 dark:text-gray-400 mt-1 leading-snug">
                {t('Le modèle sélectionné met en valeur votre expérience et vos compétences de manière professionnelle.')}
              </span>
            </div>
          </div>

          {/* Continuer Button */}
          {onSubmit && (
            <button
              onClick={onSubmit}
              className="w-80 flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="font-bold text-[17px]">{t('Continuer')}</span>
              <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
            </button>
          )}
        </div>
      </div>

      {/* MOBILE LAYOUT (< lg) */}
      <div className="flex lg:hidden flex-1 overflow-y-auto scroll-smooth min-h-0 pb-2">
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
                  className={`rounded-[18px] h-auto w-full text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-2 border-gold dark:border-gold/70 shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                      : 'border border-white/40 dark:border-white/[0.12] hover:border-white/60 dark:hover:border-white/20'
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

          {/* Mobile Color Presets */}
          <div className="flex flex-col gap-2 mt-4 px-1 text-left shrink-0">
            <span className="text-[12px] font-bold text-petrol dark:text-gray-250 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-petrol" /> {t('Personnaliser la couleur :')}
            </span>
            <div className="flex gap-3 mt-1.5">
              {colorPresets.map((preset) => (
                <button
                  key={preset.hex}
                  onClick={() => onSelectColor?.(preset.hex)}
                  className={`w-6 h-6 rounded-full border transition-all flex items-center justify-center cursor-pointer ${
                    selectedColor === preset.hex
                      ? 'border-petrol dark:border-white scale-105 shadow-sm'
                      : 'border-transparent shadow-sm'
                  }`}
                  style={{ backgroundColor: preset.hex }}
                >
                  {selectedColor === preset.hex && (
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
