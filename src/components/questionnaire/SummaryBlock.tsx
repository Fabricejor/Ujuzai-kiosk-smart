import React, { useState } from 'react';
import { Pencil, Check } from 'lucide-react';
import { motion } from 'framer-motion';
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full mb-3"
    >
      <GlassButton
        as="div"
        size="none"
        glassColor="oklch(from var(--background) l c h / 60%)"
        className="rounded-[20px] h-auto w-full text-left border border-gray-100/40 dark:border-white/10"
        contentClassName="flex items-center justify-between w-full px-5 py-4"
      >
        <div className="flex items-center gap-4 flex-1 overflow-hidden">
          {/* Icon */}
          <div className="w-10 h-10 rounded-xl bg-petrol/8 dark:bg-gold/10 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-petrol dark:text-gold" />
          </div>

          {/* Text Content */}
          <div className="flex flex-col flex-1 min-w-0 pr-2">
            <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-0.5">
              {label}
            </span>
            {isEditing ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-white/80 dark:bg-black/20 border border-gold/40 rounded-lg px-2.5 py-1 text-sm text-petrol dark:text-gold font-semibold focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all"
                autoFocus
              />
            ) : (
              <span className="text-[15px] font-bold text-petrol dark:text-gray-100 truncate">
                {value || "-"}
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (isEditing) {
              handleSave();
            } else {
              setIsEditing(true);
            }
          }}
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-petrol/5 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
        >
          {isEditing ? (
            <Check className="w-4.5 h-4.5 text-green-600 dark:text-green-400" />
          ) : (
            <Pencil className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500 hover:text-petrol dark:hover:text-gold transition-colors" />
          )}
        </button>
      </GlassButton>
    </motion.div>
  );
};
