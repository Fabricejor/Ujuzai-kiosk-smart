import React from 'react';
import { motion } from 'framer-motion';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

interface SuggestionBlockProps {
  icon: React.ElementType;
  title: string;
  description: string;
  actionType: 'note' | 'button';
  actionLabel: string;
  onActionClick?: () => void;
  priority?: 'haute' | 'moyenne' | 'basse';
}

export const SuggestionBlock: React.FC<SuggestionBlockProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  actionType, 
  actionLabel, 
  onActionClick,
  priority = 'haute',
}) => {
  const getPriorityStyles = () => {
    switch (priority) {
      case 'haute':
        return 'bg-amber-50/80 dark:bg-gold/10 text-amber-600 dark:text-gold border border-amber-200/50 dark:border-gold/20';
      case 'moyenne':
        return 'bg-petrol/5 dark:bg-petrol/10 text-petrol dark:text-petrol/60 border border-petrol/10 dark:border-petrol/20';
      case 'basse':
        return 'bg-gray-50/80 dark:bg-white/5 text-gray-400 dark:text-gray-500 border border-gray-200/30 dark:border-white/5';
      default:
        return 'bg-petrol/5 dark:bg-petrol/10 text-petrol dark:text-petrol/60 border border-petrol/10 dark:border-petrol/20';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-[95%] mx-auto mb-2"
    >
      <GlassButton
        as="div"
        size="none"
        glassColor="oklch(from var(--background) l c h / 60%)"
        className="rounded-[18px] h-auto w-full text-left border border-gray-100/40 dark:border-white/10"
        contentClassName="flex items-center justify-between w-full px-4 py-3"
      >
        <div className="flex items-center gap-3 flex-1 overflow-hidden">
          {/* Icon */}
          <div className="w-9 h-9 rounded-xl bg-petrol/8 dark:bg-gold/10 flex items-center justify-center shrink-0">
            <Icon className="w-4.5 h-4.5 text-petrol dark:text-gold" />
          </div>

          {/* Text Content */}
          <div className="flex flex-col flex-1 min-w-0 pr-1">
            <span className="text-[13px] font-bold text-petrol dark:text-gray-100 truncate">
              {title}
            </span>
            <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500 truncate mt-0.5">
              {description}
            </span>
          </div>
        </div>

        {/* Action Right Side */}
        <div className="shrink-0 ml-1">
          {actionType === 'button' ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onActionClick) onActionClick();
              }}
              className="px-3.5 py-1 rounded-full bg-petrol/8 dark:bg-gold/10 hover:bg-petrol/15 dark:hover:bg-gold/20 border border-petrol/15 dark:border-gold/20 text-[11px] font-bold text-petrol dark:text-gold transition-colors duration-200"
            >
              {actionLabel}
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onActionClick) onActionClick();
              }}
              className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase cursor-pointer transition-colors duration-200 ${getPriorityStyles()}`}
            >
              {actionLabel}
            </button>
          )}
        </div>
      </GlassButton>
    </motion.div>
  );
};
