"use client";

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, FileText, Briefcase, Zap, GraduationCap, User, Sparkles, ArrowRight, Check } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { SuggestionBlock } from './SuggestionBlock';
import { CorrectionBubble } from './CorrectionBubble';
import { useTranslation } from '@/hooks/useTranslation';

// Full suggestion data with before/after content
const suggestionsData = [
  {
    id: 'titre',
    icon: Award,
    title: "Titre professionnel",
    desc: "Ajoutez des mots clés pertinents",
    category: "Résumé professionnel",
    before: "Développeur Full Stack passionné avec 5 ans d'expérience dans la création d'applications web.",
    after: "Développeur Full Stack passionné avec 5+ ans d'expérience dans la conception et le développement d'applications web performantes et scalables.",
    impact: 92,
    priority: "haute" as const,
  },
  {
    id: 'resume',
    icon: FileText,
    title: "Résumé professionnel",
    desc: "Rendez-le plus percutant",
    category: "Résumé professionnel",
    before: "Je suis un développeur motivé qui cherche de nouvelles opportunités.",
    after: "Développeur Full Stack orienté résultats, spécialisé en React et Node.js, avec un track record de livraison de projets à fort impact.",
    impact: 88,
    priority: "haute" as const,
  },
  {
    id: 'experience',
    icon: Briefcase,
    title: "Expérience professionnelle",
    desc: "Détaillez vos missions et résultats",
    category: "Expérience",
    before: "J'ai travaillé sur des projets web pendant 3 ans dans une entreprise.",
    after: "Conception et développement de 15+ applications web avec React/Next.js, augmentant le trafic de 40% et réduisant le temps de chargement de 60%.",
    impact: 95,
    priority: "haute" as const,
  },
  {
    id: 'competences',
    icon: Zap,
    title: "Compétences techniques",
    desc: "Ajoutez des compétences clés",
    category: "Compétences",
    before: "JavaScript, HTML, CSS",
    after: "JavaScript/TypeScript, React, Next.js, Node.js, PostgreSQL, Docker, AWS, CI/CD, Git",
    impact: 78,
    priority: "moyenne" as const,
  },
  {
    id: 'formation',
    icon: GraduationCap,
    title: "Formation",
    desc: "Précisez votre spécialisation",
    category: "Formation",
    before: "Diplôme en informatique",
    after: "Master en Ingénierie Informatique — Université Paris-Saclay (2019), spécialisation en architecture logicielle et systèmes distribués.",
    impact: 65,
    priority: "moyenne" as const,
  },
  {
    id: 'infos',
    icon: User,
    title: "Informations personnelles",
    desc: "Complétez vos coordonnées",
    category: "En-tête",
    before: "Contact: email uniquement",
    after: "Email professionnel, LinkedIn, Portfolio GitHub, Localisation (Paris, France)",
    impact: 45,
    priority: "basse" as const,
  },
];

interface SuggestionPhaseProps {
  onSubmit: () => void;
}

export const SuggestionPhase: React.FC<SuggestionPhaseProps> = ({ onSubmit }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'avant' | 'apres'>('avant');
  const [correctedIds, setCorrectedIds] = useState<Set<string>>(new Set());
  const [showSwitch, setShowSwitch] = useState(false);
  // Track which suggestions are currently being dismissed (animating out)
  const [dismissingIds, setDismissingIds] = useState<Set<string>>(new Set());

  // Filter suggestions for "Avant" tab (not yet corrected and not currently dismissing)
  const pendingSuggestions = suggestionsData.filter(
    s => !correctedIds.has(s.id)
  );

  // Corrected suggestions for "Après" tab
  const correctedSuggestions = suggestionsData.filter(
    s => correctedIds.has(s.id)
  );

  const handleCorrect = useCallback((id: string) => {
    // Start dismissing animation
    setDismissingIds(prev => new Set(prev).add(id));

    // After slide-out animation completes, mark as corrected
    setTimeout(() => {
      setCorrectedIds(prev => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
      setDismissingIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });

      // Show switch after first correction
      if (!showSwitch) {
        setShowSwitch(true);
      }

      toast(t('Correction appliquée !'), {
        icon: '✨',
        style: {
          borderRadius: '16px',
          background: '#0E5A6F',
          color: '#fff',
          fontWeight: '600',
          fontSize: '14px',
        },
      });
    }, 400);
  }, [showSwitch, t]);

  const handleCorrectAll = useCallback(() => {
    const pendingIds = pendingSuggestions.map(s => s.id);
    setDismissingIds(prev => {
      const next = new Set(prev);
      pendingIds.forEach(id => next.add(id));
      return next;
    });

    setTimeout(() => {
      setCorrectedIds(prev => {
        const next = new Set(prev);
        pendingIds.forEach(id => next.add(id));
        return next;
      });
      setDismissingIds(prev => {
        const next = new Set(prev);
        pendingIds.forEach(id => next.delete(id));
        return next;
      });

      if (!showSwitch) {
        setShowSwitch(true);
      }

      toast(t('Toutes les corrections ont été appliquées !'), {
        icon: '✨',
        style: {
          borderRadius: '16px',
          background: '#0E5A6F',
          color: '#fff',
          fontWeight: '600',
          fontSize: '14px',
        },
      });
    }, 400);
  }, [pendingSuggestions, showSwitch, t]);



  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col w-full h-full"
    >
      {/* Header: Image + Title + Switch */}
      <div className="flex items-center justify-between w-full mb-4 mt-0 shrink-0 border-b border-gray-100 dark:border-white/5 pb-2.5">
        <div className="flex items-center gap-3 min-w-0">
          {/* AI Image — compact */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-12 h-12 shrink-0"
          >
            <Image
              src="/images/suggestions IA.png"
              alt="Robot IA"
              fill
              sizes="48px"
              className="object-contain"
            />
          </motion.div>

          {/* Title + Subtitle */}
          <div className="flex flex-col min-w-0 text-left">
            <motion.h2
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl font-extrabold text-petrol dark:text-gray-100 flex items-center gap-1.5 leading-tight"
            >
              {t('Suggestions IA')} <Sparkles className="w-4.5 h-4.5 text-gold shrink-0 animate-pulse" />
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[11px] md:text-xs text-gray-400 dark:text-gray-500 font-medium leading-normal max-w-[95%] mt-0.5"
              dangerouslySetInnerHTML={{ __html: t("Nos suggestions pour améliorer chaque section de votre CV") }}
            />
          </div>
        </div>

        {/* Avant / Après Switch — appears after first correction */}
        <AnimatePresence>
          {showSwitch && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-end shrink-0"
            >
              <div className="relative flex bg-gray-100/80 dark:bg-white/5 rounded-full p-0.5 border border-gray-200/50 dark:border-white/8 shadow-sm">
                {/* Sliding pill indicator */}
                <motion.div
                  layout
                  className="absolute top-0.5 bottom-0.5 rounded-full bg-white dark:bg-petrol shadow-md dark:shadow-[0_2px_12px_rgba(14,90,111,0.3)]"
                  style={{
                    width: 'calc(50% - 2px)',
                    left: activeTab === 'avant' ? '2px' : 'calc(50%)',
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />

                <button
                  onClick={() => setActiveTab('avant')}
                  className={`relative z-10 px-4 py-1.5 rounded-full text-[11px] font-bold transition-colors duration-200 ${
                    activeTab === 'avant'
                      ? 'text-petrol dark:text-white'
                      : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
                  }`}
                >
                  {t('Avant')}
                </button>

                <button
                  onClick={() => setActiveTab('apres')}
                  className={`relative z-10 px-4 py-1.5 rounded-full text-[11px] font-bold transition-colors duration-200 flex items-center gap-1 ${
                    activeTab === 'apres'
                      ? 'text-petrol dark:text-gold'
                      : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
                  }`}
                >
                  {t('Après')}
                  <Sparkles className={`w-3 h-3 transition-colors duration-200 ${
                    activeTab === 'apres' ? 'text-gold' : 'text-gray-300 dark:text-gray-600'
                  }`} />
                </button>
              </div>

              {/* Counter badge */}
              <div className="mt-1.5 mr-1">
                <motion.span
                  key={correctedIds.size}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-[10px] font-bold text-gold/75 dark:text-gold/60"
                >
                  {correctedIds.size} / {suggestionsData.length} {t('corrections appliquées')}
                </motion.span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scrollable Bubbles Area */}
      <div className="flex-1 overflow-y-auto w-full scroll-smooth pb-4 min-h-0">
        <AnimatePresence mode="wait">
          {activeTab === 'avant' ? (
            <motion.div
              key="avant-tab"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full p-1"
            >
              {pendingSuggestions.length > 0 && (
                <div className="col-span-full flex justify-end mb-2">
                  <button
                    onClick={handleCorrectAll}
                    className="px-5 py-2.5 rounded-2xl bg-gradient-to-br from-gold to-yellow-400 text-white font-bold text-xs shadow-md hover:scale-[1.02] active:scale-98 transition-transform flex items-center gap-2 cursor-pointer border-none"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                    {t('Appliquer toutes les suggestions')}
                  </button>
                </div>
              )}
              <AnimatePresence>
                {pendingSuggestions.map((sug, i) => (
                  <motion.div
                    key={sug.id}
                    layout
                    exit={{
                      x: 300,
                      opacity: 0,
                      scale: 0.9,
                      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
                    }}
                    animate={
                      dismissingIds.has(sug.id)
                        ? { x: 300, opacity: 0, scale: 0.9 }
                        : { x: 0, opacity: 1, scale: 1 }
                    }
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="w-full flex"
                  >
                    <SuggestionBlock
                      icon={sug.icon}
                      title={sug.title}
                      description={sug.desc}
                      actionType={sug.priority === 'haute' ? 'button' : 'note'}
                      actionLabel={sug.priority === 'haute' ? t('corriger') : sug.priority === 'moyenne' ? t('Moyenne') : t('Basse')}
                      onActionClick={() => handleCorrect(sug.id)}
                      priority={sug.priority}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* All corrected message */}
              {pendingSuggestions.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="col-span-full flex flex-col items-center justify-center py-12 text-center w-full"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                    className="text-4xl mb-3"
                  >
                    🎉
                  </motion.div>
                  <p className="text-lg font-bold text-petrol dark:text-gold">
                    {t('Toutes les corrections sont appliquées !')}
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                    {t('Basculez sur "Après" pour voir le résultat')}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="apres-tab"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full p-1"
            >
              {correctedSuggestions.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full flex flex-col items-center justify-center py-12 text-gray-400 gap-2 w-full"
                >
                  <Check className="w-8 h-8 text-gold/50" />
                  <p className="text-sm font-medium">{t('Pas de suggestions pour cette étape.')}</p>
                </motion.div>
              ) : (
                correctedSuggestions.map((sug, i) => (
                  <div key={sug.id} className="w-full flex">
                    <CorrectionBubble
                      icon={sug.icon}
                      title={sug.title}
                      category={sug.category}
                      before={sug.before}
                      after={sug.after}
                      impact={sug.impact}
                      isNew={true}
                      index={i}
                    />
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
