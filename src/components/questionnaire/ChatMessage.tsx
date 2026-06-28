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
      className={`flex w-full mb-4 ${isAI ? 'justify-end pr-2' : 'justify-start items-start pl-2'}`}
    >
      {/* User Avatar (Left) */}
      {!isAI && (
        <div className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center mr-2 mt-0.5 shrink-0 border border-gray-100 z-20">
          <User className="w-4 h-4 text-petrol" />
        </div>
      )}

      {/* Bubble Container */}
      <div className={`relative max-w-[85%] ${isAI ? 'cursor-pointer' : ''}`}>

        {/* Sparkle Icon (AI only, top right overlap) */}
        {isAI && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-50 z-20">
            <Sparkles className="w-3 h-3 text-gold" />
          </div>
        )}

        {/* Gradient Border Wrapper for User, Standard Div for AI */}
        <div className={`relative ${!isAI ? 'p-[1.5px] bg-gradient-to-br from-petrol/60 via-petrol/30 to-gold/70 rounded-[28px] shadow-sm' : ''}`}>
          {/* The Glass Component */}
          <GlassButton
            onClick={isAI ? onPlayAudio : undefined}
            className={`h-auto p-0 w-full
              ${isAI
                ? 'rounded-[28px] border border-[#E4E8EA] shadow-sm'
                : 'rounded-[26px] border-none' /* Inner radius slightly smaller to fit perfectly in wrapper */}
            `}
            glassColor={
              isAI
                ? "rgba(244, 246, 247, 0.85)" // #F4F6F7 with 85% opacity for blur effect
                : "rgba(255, 255, 255, 0.85)" // White glass for user to contrast the gradient border
            }
            contentClassName="flex-col items-start px-5 py-2 w-full h-full justify-center"
          >
            <p className={`font-semibold text-[14px] leading-snug text-left w-full ${isAI ? 'text-petrol' : 'text-petrol'}`}>
              {text}
            </p>

            {/* Timestamp & Checks (AI Only) */}
            {isAI && (
              <div className="flex items-center gap-1 text-[10px] font-medium w-full justify-end text-gray-500">
                <span>{timestamp}</span>
                <CheckCheck className="w-3.5 h-3.5 text-[#0E5A6F]/60" />
              </div>
            )}
          </GlassButton>
        </div>
      </div>
    </motion.div>
  );
};
