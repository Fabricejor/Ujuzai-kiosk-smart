"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, TrendingUp } from 'lucide-react';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

interface CorrectionBubbleProps {
  icon: React.ElementType;
  title: string;
  category: string;
  before: string;
  after: string;
  impact: number;
  isNew?: boolean;
  index?: number;
}

export const CorrectionBubble: React.FC<CorrectionBubbleProps> = ({
  icon: Icon,
  title,
  category,
  before,
  after,
  impact,
  isNew = true,
  index = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Determine if content is long enough to need expand/collapse
  const isLongContent = before.length > 80 || after.length > 80;

  // Impact color based on percentage
  const getImpactColor = (val: number) => {
    if (val >= 85) return { bg: 'bg-emerald-50 dark:bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', ring: 'ring-emerald-200 dark:ring-emerald-500/20' };
    if (val >= 60) return { bg: 'bg-amber-50 dark:bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', ring: 'ring-amber-200 dark:ring-amber-500/20' };
    return { bg: 'bg-gray-50 dark:bg-gray-500/10', text: 'text-gray-600 dark:text-gray-400', ring: 'ring-gray-200 dark:ring-gray-500/20' };
  };

  const impactColors = getImpactColor(impact);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-[95%] mx-auto mb-2"
    >
      <GlassButton
        as="div"
        size="none"
        glassColor="oklch(from var(--background) l c h / 60%)"
        className="rounded-[18px] h-auto w-full text-left border border-gray-100/40 dark:border-white/10"
        contentClassName="flex flex-col w-full p-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between w-full px-4 pt-3 pb-1.5">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-petrol/8 dark:bg-gold/10 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-petrol dark:text-gold" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                {category}
              </span>
              <span className="text-[13px] font-bold text-petrol dark:text-gray-100 truncate">
                {title}
              </span>
            </div>
          </div>

          {/* Impact Badge */}
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${impactColors.bg} ring-1 ${impactColors.ring} shrink-0`}>
            <TrendingUp className={`w-3 h-3 ${impactColors.text}`} />
            <span className={`text-[11px] font-bold ${impactColors.text}`}>
              {impact}%
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className="px-4 pb-3">
          {/* Before Text — greyed out */}
          <div className={`transition-all duration-300 ${isLongContent && !isExpanded ? 'max-h-[52px] overflow-hidden' : ''}`}>
            <p className="text-[13px] leading-relaxed text-gray-400 dark:text-gray-500 font-medium">
              {before}
            </p>
          </div>

          {/* After Text — colored background */}
          <motion.div
            initial={isNew ? { opacity: 0, y: 6 } : {}}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 + 0.2, duration: 0.35 }}
            className={`mt-2 rounded-lg px-3 py-2.5 transition-all duration-300 ${
              isNew
                ? 'bg-gradient-to-r from-gold/8 via-emerald-500/6 to-gold/8 dark:from-gold/12 dark:via-emerald-500/8 dark:to-gold/12 border border-gold/15 dark:border-gold/20'
                : 'bg-gray-50/60 dark:bg-white/3 border border-gray-100/30 dark:border-white/5'
            } ${isLongContent && !isExpanded ? 'max-h-[68px] overflow-hidden' : ''}`}
          >
            <p className={`text-[13px] leading-relaxed font-semibold ${
              isNew
                ? 'text-petrol dark:text-gold/90'
                : 'text-gray-500 dark:text-gray-400'
            }`}>
              {after}
            </p>
          </motion.div>

          {/* Impact bar mini */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${impact}%` }}
                transition={{ delay: index * 0.08 + 0.4, duration: 0.6, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  impact >= 85
                    ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                    : impact >= 60
                      ? 'bg-gradient-to-r from-gold to-amber-400'
                      : 'bg-gradient-to-r from-gray-300 to-gray-400'
                }`}
              />
            </div>
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500">
              Impact de l&apos;amélioration
            </span>
          </div>

          {/* Expand/Collapse Toggle */}
          {isLongContent && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="flex items-center gap-1 mt-2.5 text-[11px] font-semibold text-petrol/60 dark:text-gold/50 hover:text-petrol dark:hover:text-gold transition-colors"
            >
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </motion.div>
              {isExpanded ? 'Réduire' : 'Voir les détails'}
            </button>
          )}
        </div>
      </GlassButton>
    </motion.div>
  );
};
