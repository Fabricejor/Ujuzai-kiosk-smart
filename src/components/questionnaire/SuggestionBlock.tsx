import React from 'react';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

interface SuggestionBlockProps {
  icon: React.ElementType;
  title: string;
  description: string;
  actionType: 'note' | 'button';
  actionLabel: string;
  onActionClick?: () => void;
}

export const SuggestionBlock: React.FC<SuggestionBlockProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  actionType, 
  actionLabel, 
  onActionClick 
}) => {
  return (
    <div className="w-full mb-3 shadow-sm">
      <GlassButton
        type="button"
        glassColor="transparent"
        className="w-full h-auto min-h-[72px] p-0 border-[1.5px] border-petrol dark:border-gold rounded-[28px] text-left cursor-default backdrop-blur-md bg-transparent"
        contentClassName="flex items-center justify-between w-full h-full px-5 py-3"
      >
        <div className="flex items-center gap-4 flex-1 overflow-hidden">
          {/* Icon Box */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-petrol/10 to-petrol/5 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-petrol" />
          </div>

          {/* Text Content */}
          <div className="flex flex-col flex-1 min-w-0 pr-2">
            <span className="text-sm font-bold text-petrol dark:text-gold truncate">
              {title}
            </span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 truncate mt-0.5">
              {description}
            </span>
          </div>
        </div>

        {/* Action Right Side */}
        <div className="shrink-0 ml-2">
          {actionType === 'button' ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onActionClick) onActionClick();
              }}
              className="px-3 py-1.5 rounded-full bg-petrol/5 dark:bg-petrol/20 hover:bg-petrol/10 dark:hover:bg-petrol/30 border border-petrol/20 text-xs font-semibold text-petrol dark:text-gold transition-colors"
            >
              {actionLabel}
            </button>
          ) : (
            <div className={`px-3 py-1 rounded-full border text-xs font-bold ${
              actionLabel.toLowerCase() === 'haute' 
                ? 'bg-petrol/5 dark:bg-petrol/20 text-petrol dark:text-gold border-petrol/20' 
                : 'bg-gold/5 dark:bg-gold/10 text-gold border-gold/20'
            }`}>
              {actionLabel}
            </div>
          )}
        </div>
      </GlassButton>
    </div>
  );
};
