"use client";

import React from 'react';
import { Sparkles, User, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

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
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`flex w-full mb-3 ${isAI ? 'justify-start' : 'justify-end'}`}
    >
      {/* AI Avatar (Left) */}
      {isAI && (
        <div className="w-8 h-8 rounded-full bg-petrol/10 dark:bg-white/8 backdrop-blur-sm flex items-center justify-center mr-2 mt-1 shrink-0 border border-petrol/20 dark:border-white/10">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
        </div>
      )}

      {/* Bubble */}
      <div
        onClick={isAI ? onPlayAudio : undefined}
        className={`
          relative max-w-[80%] group
          ${isAI ? 'cursor-pointer' : ''}
        `}
      >
        {/* Glass bubble shell */}
        <div
          className={`
            relative isolate overflow-hidden px-4 py-3
            ${isAI
              ? 'rounded-2xl rounded-tl-md bg-white/60 dark:bg-white/[0.07] border border-white/40 dark:border-white/[0.12] backdrop-blur-xl'
              : 'rounded-2xl rounded-tr-md bg-gold/10 dark:bg-gold/[0.08] border border-gold/20 dark:border-gold/[0.15] backdrop-blur-xl'
            }
            shadow-[0_2px_12px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.2)]
            transition-all duration-300
            ${isAI ? 'hover:bg-white/70 dark:hover:bg-white/[0.10]' : ''}
          `}
        >
          {/* Liquid glass inner highlight — top edge reflex */}
          <div className={`
            absolute inset-x-0 top-0 h-[1px] pointer-events-none
            ${isAI
              ? 'bg-gradient-to-r from-transparent via-white/60 dark:via-white/20 to-transparent'
              : 'bg-gradient-to-r from-transparent via-gold/30 dark:via-gold/15 to-transparent'
            }
          `} />

          {/* Inner glass sheen — subtle gradient overlay */}
          <div className={`
            absolute inset-0 pointer-events-none rounded-[inherit]
            ${isAI
              ? 'bg-gradient-to-b from-white/30 dark:from-white/[0.04] to-transparent'
              : 'bg-gradient-to-b from-gold/10 dark:from-gold/[0.03] to-transparent'
            }
          `} />

          {/* Message Text */}
          <p className={`
            relative z-10 text-[14.5px] leading-relaxed font-medium
            ${isAI
              ? 'text-gray-800 dark:text-gray-100'
              : 'text-gray-800 dark:text-gray-100'
            }
          `}>
            {text}
          </p>

          {/* Timestamp + TTS hint */}
          <div className={`
            relative z-10 flex items-center gap-1.5 mt-1.5
            ${isAI ? 'justify-start' : 'justify-end'}
          `}>
            <span className={`text-[10px] font-medium ${
              isAI
                ? 'text-gray-400/80 dark:text-gray-500'
                : 'text-petrol/40 dark:text-gold/40'
            }`}>
              {timestamp}
            </span>
            {isAI && (
              <Volume2 className="w-3 h-3 text-petrol/30 dark:text-gold/30 group-hover:text-petrol/60 dark:group-hover:text-gold/50 transition-colors" />
            )}
          </div>
        </div>
      </div>

      {/* User Avatar (Right) */}
      {!isAI && (
        <div className="w-8 h-8 rounded-full bg-gold/10 dark:bg-gold/[0.08] backdrop-blur-sm flex items-center justify-center ml-2 mt-1 shrink-0 border border-gold/20 dark:border-gold/[0.12]">
          <User className="w-3.5 h-3.5 text-petrol dark:text-gold" />
        </div>
      )}
    </motion.div>
  );
};
