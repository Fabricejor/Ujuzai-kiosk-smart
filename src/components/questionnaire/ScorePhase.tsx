"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface ScoreCategoryProps {
  label: string;
  score: number;
  delay: number;
}

const ScoreCategory: React.FC<ScoreCategoryProps> = ({ label, score, delay }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full mb-3">
      <div className="flex items-center justify-between px-1">
        <span className="text-[13px] font-bold text-petrol dark:text-gray-200">{label}</span>
        <span className="text-[13px] font-bold text-gray-500 dark:text-gray-400">{score}/100</span>
      </div>
      <div className="h-2.5 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-petrol to-gold"
        />
      </div>
    </div>
  );
};

export const ScorePhase = () => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const targetScore = 87;

  // Animated counter for the main score
  useEffect(() => {
    let startTime: number;
    const duration = 1500;

    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setScore(Math.floor(easeProgress * targetScore));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [targetScore]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col items-center w-full h-full pb-4 px-2"
    >
      {/* Header */}
      <div className="text-center mb-6 mt-2 shrink-0">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-extrabold text-petrol dark:text-gray-100 mb-2"
        >
          {t('Score de votre CV')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm font-medium text-gray-500 dark:text-gray-400"
          dangerouslySetInnerHTML={{ __html: t("Voici l'évaluation de votre CV<br />par notre IA") }}
        />
      </div>

      <div className="flex-1 overflow-y-auto w-full scroll-smooth flex flex-col items-center px-2">
        {/* Circular Progress */}
        <div className="relative w-48 h-48 mb-4 shrink-0 flex items-center justify-center">
          {/* Sparkles (decorative) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-20px] pointer-events-none"
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 bg-gold/60 rounded-full"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${i * 60}deg) translateY(-100px)`,
                }}
              />
            ))}
          </motion.div>

          <svg className="w-full h-full -rotate-90 drop-shadow-md">
            {/* Background circle */}
            <circle
              cx="96"
              cy="96"
              r="84"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="12"
              className="text-gray-100 dark:text-white/5"
            />
            {/* Animated progress circle (Petrol) */}
            <motion.circle
              cx="96"
              cy="96"
              r="84"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
              className="text-petrol"
              initial={{ strokeDasharray: "0 528" }}
              animate={{ strokeDasharray: `${(targetScore / 100) * 528 * 0.6} 528` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            {/* Animated progress circle (Gold part) */}
            <motion.circle
              cx="96"
              cy="96"
              r="84"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
              className="text-gold"
              initial={{ strokeDasharray: "0 528" }}
              animate={{ strokeDasharray: `${(targetScore / 100) * 528 * 0.4} 528` }}
              style={{ strokeDashoffset: -((targetScore / 100) * 528 * 0.6) }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-6xl font-extrabold text-petrol dark:text-gray-100 leading-none -ml-2">
              {score}
            </span>
            <span className="text-sm font-bold text-gray-400 dark:text-gray-500 mt-1">
              /100
            </span>
          </div>
        </div>

        {/* Rating Text & Stars */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
          className="flex flex-col items-center mb-8 shrink-0"
        >
          <span className="text-lg font-bold text-petrol dark:text-gray-100 mb-2">
            {t('Excellent !')}
          </span>
          <div className="flex gap-1.5">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 1.2 + i * 0.1, type: "spring", stiffness: 300 }}
              >
                <Star
                  className={`w-6 h-6 ${i < 4 ? 'fill-gold text-gold' : 'fill-gold/30 text-gold/30'}`}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Categories Progress */}
        <div className="w-[90%] flex flex-col">
          <ScoreCategory label={t('Expérience')} score={90} delay={0.3} />
          <ScoreCategory label={t('Compétences')} score={85} delay={0.4} />
          <ScoreCategory label={t('Formation')} score={80} delay={0.5} />
          <ScoreCategory label={t('Informations')} score={95} delay={0.6} />
          <ScoreCategory label={t('Compatibilité ATS')} score={92} delay={0.7} />
        </div>
      </div>
    </motion.div>
  );
};
