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
      <div className="h-[100dvh] bg-gray-50 dark:bg-[#09090b] font-sans relative overflow-hidden selection:bg-petrol selection:text-white">
        
        {/* Animated Background Light Waves */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Wave 1: Petrol Blue */}
          <motion.div
            animate={{
              y: ["-10%", "10%", "-10%"],
              x: ["-5%", "10%", "-5%"],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-20%] left-[-10%] w-[120%] h-[120%] bg-petrol/10 dark:bg-petrol/5 blur-[120px] rounded-full"
          />
          
          {/* Wave 2: Gold */}
          <motion.div
            animate={{
              y: ["10%", "-10%", "10%"],
              x: ["10%", "-5%", "10%"],
              scale: [1.1, 1, 1.1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-20%] right-[-10%] w-[120%] h-[120%] bg-gold/10 dark:bg-gold/5 blur-[120px] rounded-full"
          />
        </div>

        <main className="relative w-full h-full flex flex-col items-center justify-center p-4">
          <QuestionnaireFlow />
        </main>
      </div>
    </TranslationProvider>
  );
}
