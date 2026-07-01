"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

// ─── Score Row (no progress bar, just label + score like the design) ─────
interface ScoreRowProps {
  label: string;
  score: number;
  delay: number;
}

const ScoreRow: React.FC<ScoreRowProps> = ({ label, score, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="flex flex-col gap-1.5 w-full py-3 border-b border-gray-100/60 dark:border-white/[0.06] last:border-b-0"
  >
    <div className="flex items-center justify-between">
      <span className="text-[14px] font-semibold text-gray-600 dark:text-gray-300">{label}</span>
      <span className="text-[14px] font-bold text-petrol dark:text-gray-100">{score}/100</span>
    </div>
    <div className="h-[5px] w-full bg-gray-100 dark:bg-white/[0.06] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-petrol to-gold"
      />
    </div>
  </motion.div>
);

// ─── Main Component ─────────────────────────────────────────────────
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
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setScore(Math.floor(easeProgress * targetScore));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [targetScore]);

  // SVG circle math
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const scorePercent = targetScore / 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col items-center w-full h-full px-4"
    >
      {/* Title — no subtitle per request */}
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[22px] font-extrabold text-petrol dark:text-gray-100 mb-4 mt-1 shrink-0 text-center"
      >
        {t('Score de votre CV')}
      </motion.h2>

      {/* Circular Gauge */}
      <div className="relative shrink-0 flex items-center justify-center mb-3" style={{ width: 180, height: 180 }}>
        <svg width="180" height="180" className="drop-shadow-sm">
          {/* Background track */}
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="14"
            className="text-gray-100 dark:text-white/[0.06]"
          />
          {/* Petrol arc (first 60% of score) */}
          <motion.circle
            cx="90"
            cy="90"
            r={radius}
            fill="transparent"
            stroke="#0E5A6F"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - (scorePercent * 0.6 * circumference) }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
          />
          {/* Gold arc (remaining 40% of score) */}
          <motion.circle
            cx="90"
            cy="90"
            r={radius}
            fill="transparent"
            stroke="#D4AF37"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - (scorePercent * 0.4 * circumference) }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            style={{
              transform: `rotate(${-90 + scorePercent * 0.6 * 360}deg)`,
              transformOrigin: '50% 50%',
            }}
          />
        </svg>

        {/* Center score number */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-0.5">
            <span className="text-[52px] font-extrabold text-petrol dark:text-gray-100 leading-none tracking-tight">
              {score}
            </span>
            <span className="text-[18px] font-bold text-gray-400 dark:text-gray-500">
              /100
            </span>
          </div>
        </div>
      </div>

      {/* "Excellent !" + Stars */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, duration: 0.5, type: "spring" }}
        className="flex flex-col items-center mb-4 shrink-0"
      >
        <span className="text-[16px] font-bold text-petrol dark:text-gray-100 mb-1.5">
          {t('Excellent !')}
        </span>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 1.0 + i * 0.08, type: "spring", stiffness: 300 }}
            >
              <Star
                className={`w-5 h-5 ${i < 4 ? 'fill-gold text-gold' : 'fill-gold/30 text-gold/30'}`}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Divider */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent mb-1 shrink-0" />

      {/* Score Rows — flat list, no progress bars */}
      <div className="w-full flex-1 min-h-0 overflow-y-auto">
        <ScoreRow label={t('Expérience')} score={90} delay={0.4} />
        <ScoreRow label={t('Compétences')} score={85} delay={0.5} />
        <ScoreRow label={t('Formation')} score={80} delay={0.6} />
        <ScoreRow label={t('Informations')} score={95} delay={0.7} />
        <ScoreRow label={t('Compatibilité ATS')} score={92} delay={0.8} />
      </div>
    </motion.div>
  );
};
