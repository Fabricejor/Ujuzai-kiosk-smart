"use client";

import 'regenerator-runtime/runtime';
import { TranslationProvider } from '@/hooks/useTranslation';
import { QuestionnaireFlow } from '@/components/questionnaire/QuestionnaireFlow';
import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <TranslationProvider>
      <Toaster position="top-center" />
      <div className="h-[100dvh] bg-gray-50 dark:bg-[#090a0f] font-sans relative overflow-hidden selection:bg-petrol selection:text-white">
        
        {/* Animated Background Light Waves (Dark Mode Version) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Wave 1: Petrol Blue */}
          <motion.div
            animate={{
              y: ["-20%", "20%", "-20%"],
              x: ["-10%", "30%", "-10%"],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-30%] left-[-20%] w-[140%] h-[140%] bg-petrol/20 blur-[140px] rounded-[100%] mix-blend-screen"
          />
          
          {/* Wave 2: Gold */}
          <motion.div
            animate={{
              y: ["20%", "-20%", "20%"],
              x: ["30%", "-10%", "30%"],
              scale: [1.2, 1, 1.2],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-30%] right-[-20%] w-[140%] h-[140%] bg-gold/15 blur-[140px] rounded-[100%] mix-blend-screen"
          />
          
          {/* Wave 3: Center ambient light */}
          <motion.div
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[20%] w-[60%] h-[60%] bg-petrol/10 blur-[100px] rounded-full mix-blend-screen"
          />
        </div>

        <main className="relative w-full h-full flex flex-col items-center justify-center p-4">
          <QuestionnaireFlow />
        </main>
      </div>
    </TranslationProvider>
  );
}
