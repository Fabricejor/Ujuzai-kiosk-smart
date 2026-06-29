import React, { useState } from 'react';
import { Pencil, Check } from 'lucide-react';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

interface SummaryBlockProps {
  icon: React.ElementType;
  label: string;
  value: string;
  onSave: (newValue: string) => void;
}

export const SummaryBlock: React.FC<SummaryBlockProps> = ({ icon: Icon, label, value, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);

  const handleSave = () => {
    onSave(editValue);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSave();
  };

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
          <div className="flex flex-col flex-1 min-w-0 pr-4">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-0.5">
              {label}
            </span>
            {isEditing ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-white/50 dark:bg-black/20 border border-gold/50 rounded px-2 py-1 text-sm text-petrol dark:text-gold font-semibold focus:outline-none focus:ring-1 focus:ring-gold"
                autoFocus
              />
            ) : (
              <span className="text-sm font-bold text-petrol dark:text-gold truncate">
                {value || "-"}
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            if (isEditing) {
              handleSave();
            } else {
              setIsEditing(true);
            }
          }}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
        >
          {isEditing ? (
            <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
          ) : (
            <Pencil className="w-3.5 h-3.5 text-gray-400 dark:text-gold/70 hover:text-gold dark:hover:text-gold transition-colors" />
          )}
        </div>
      </GlassButton>
    </div>
  );
};
