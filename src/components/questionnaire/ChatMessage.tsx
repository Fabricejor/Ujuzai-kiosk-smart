"use client";

import React from 'react';
import { Sparkles, User, CheckCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

export interface MessageProps {
  id: string;
  type: 'ai' | 'user';
  text: string;
  timestamp: string;
  onPlayAudio?: () => void;
}

export const ChatMessage: React.FC<MessageProps> = ({ type, text, timestamp, onPlayAudio }) => {
  const isAI = type === 'ai';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`flex w-full mb-5 ${isAI ? 'justify-end pr-1' : 'justify-start items-end pl-1'}`}
    >
      {/* User Avatar (Left) */}
      {!isAI && (
        <div className="w-10 h-10 rounded-full bg-white dark:bg-white/10 shadow-sm flex items-center justify-center mr-3 mb-1 shrink-0 border border-gray-100 dark:border-white/15">
          <User className="w-4.5 h-4.5 text-petrol dark:text-gold" />
        </div>
      )}

      {/* Bubble */}
      <div className={`relative max-w-[78%] ${isAI ? 'cursor-pointer' : ''}`}>
        {/* Sparkle Icon (AI only, top right overlap) */}
        {isAI && (
          <div className="absolute -top-2.5 -right-2.5 w-7 h-7 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-gray-100/60 dark:border-white/10 z-20">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
          </div>
        )}

        {/* Liquid Glass Bubble */}
        <GlassButton
          as="div"
          size="none"
          onClick={isAI ? onPlayAudio : undefined}
          glassColor={isAI ? "oklch(from var(--background) l c h / 60%)" : "oklch(0.97 0.02 90 / 70%)"}
          className={`
            rounded-[22px] h-auto text-left
            ${isAI
              ? 'rounded-tr-md border border-gray-100/40 dark:border-white/10'
              : 'rounded-tl-md border border-gold/15 dark:border-gold/15'
            }
          `}
          contentClassName="flex-col items-start px-5 py-3.5 w-full"
        >
          <p className={`font-semibold text-[15px] leading-relaxed ${isAI ? 'text-petrol dark:text-gray-100' : 'text-gray-800 dark:text-gray-100'}`}>
            {text}
          </p>

          {/* Timestamp & Checks */}
          <div className={`flex items-center gap-1 mt-1.5 text-[11px] font-medium ${isAI ? 'justify-end w-full' : 'justify-start'}`}>
            <span className={isAI ? 'text-gray-400 dark:text-gray-500' : 'text-petrol/50 dark:text-gold/50'}>
              {timestamp}
            </span>
            {isAI && (
              <CheckCheck className="w-3.5 h-3.5 text-petrol/50 dark:text-gold/60" />
            )}
          </div>
        </GlassButton>
      </div>
    </motion.div>
  );
};
