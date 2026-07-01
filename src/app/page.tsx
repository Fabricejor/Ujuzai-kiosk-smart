"use client";

import 'regenerator-runtime/runtime';
import { TranslationProvider } from '@/hooks/useTranslation';
import { QuestionnaireFlow } from '@/components/questionnaire/QuestionnaireFlow';
import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';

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
        
        {/* 
          Background — Static radial gradient
          Dark: Gold center radiating outward into petrol blue, blending with the dark bg
          Light: Very subtle warm yellow tint only
        */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Dark mode: Linear gradient — gold top → petrol bottom */}
          <div 
            className="absolute inset-0 hidden dark:block"
            style={{
              background: `
                linear-gradient(
                  to bottom,
                  rgba(212, 175, 55, 0.10) 0%,
                  rgba(212, 175, 55, 0.05) 30%,
                  rgba(14, 90, 111, 0.08) 60%,
                  rgba(14, 90, 111, 0.12) 100%
                )
              `,
            }}
          />
          
          {/* Light mode: Very subtle warm yellow tint */}
          <div 
            className="absolute inset-0 dark:hidden"
            style={{
              background: `
                radial-gradient(
                  ellipse 60% 50% at 50% 45%,
                  rgba(212, 175, 55, 0.04) 0%,
                  rgba(212, 175, 55, 0.02) 40%,
                  transparent 100%
                )
              `,
            }}
          />
        </div>

        <main className="relative w-full h-full flex flex-col items-center justify-center p-0">
          <QuestionnaireFlow />
        </main>
      </div>
    </TranslationProvider>
  );
}
