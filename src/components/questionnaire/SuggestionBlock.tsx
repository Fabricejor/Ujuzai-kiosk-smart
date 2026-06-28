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
    <div className="w-full mb-3 relative p-[1.5px] bg-gradient-to-br from-petrol/60 via-petrol/30 to-gold/70 rounded-[28px] shadow-sm">
      <GlassButton
        type="button"
        glassColor="rgba(255, 255, 255, 0.85)"
        className="w-full h-auto min-h-[72px] p-0 border-none rounded-[26px] text-left cursor-default"
        contentClassName="flex items-center justify-between w-full h-full px-5 py-3"
      >
        <div className="flex items-center gap-4 flex-1 overflow-hidden">
          {/* Icon Box */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-petrol/10 to-petrol/5 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-petrol" />
          </div>

          {/* Text Content */}
          <div className="flex flex-col flex-1 min-w-0 pr-2">
            <span className="text-sm font-bold text-petrol truncate">
              {title}
            </span>
            <span className="text-xs font-medium text-gray-500 truncate mt-0.5">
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
              className="px-3 py-1.5 rounded-full bg-petrol/5 hover:bg-petrol/10 border border-petrol/20 text-xs font-semibold text-petrol transition-colors"
            >
              {actionLabel}
            </button>
          ) : (
            <div className={`px-3 py-1 rounded-full border text-xs font-bold ${
              actionLabel.toLowerCase() === 'haute' 
                ? 'bg-petrol/5 text-petrol border-petrol/20' 
                : 'bg-gold/5 text-gold border-gold/20'
            }`}>
              {actionLabel}
            </div>
          )}
        </div>
      </GlassButton>
    </div>
  );
};
