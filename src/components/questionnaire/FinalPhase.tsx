"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Download, Printer, Plus, FileText } from 'lucide-react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/useTranslation';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

interface FinalPhaseProps {
  userName?: string;
  onRestart: () => void;
}

export const FinalPhase: React.FC<FinalPhaseProps> = ({ userName, onRestart }) => {
  const { t } = useTranslation();
  // Format user name for filename (e.g. "Mamadou Diop" -> "Mamadou_Diop_CV.pdf")
  const fileName = userName
    ? `${userName.replace(/\s+/g, '_')}_CV.pdf`
    : 'Mon_CV.pdf';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center w-full h-full pb-6 px-4"
    >
      <div className="flex-1 flex flex-col items-center justify-center w-full w-max-md">
        
        {/* Animated Checkmark Circle */}
        <div className="relative w-40 h-40 mb-8 flex items-center justify-center shrink-0">
          {/* Gold Glow Rings */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 bg-gradient-to-br from-gold/30 to-yellow-500/10 rounded-full blur-xl"
          />
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="absolute inset-4 bg-gradient-to-br from-gold to-amber-300 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.4)]"
          />
          {/* Inner Petrol Circle */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.3 }}
            className="absolute inset-6 bg-petrol dark:bg-[#083a48] rounded-full flex items-center justify-center shadow-inner"
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.6 }}
            >
              <Check className="w-14 h-14 text-gold" strokeWidth={3.5} />
            </motion.div>
          </motion.div>

          {/* Simple decorative confetti particles inside the SVG */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-40px] pointer-events-none"
          >
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-sm"
                style={{
                  backgroundColor: i % 2 === 0 ? '#D4AF37' : '#0E5A6F',
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${i * 45}deg) translateY(-100px) rotate(${i * 20}deg)`,
                  opacity: 0.6
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-extrabold text-petrol dark:text-gray-100 mb-2">
            {t('Votre CV est prêt !')}
          </h2>
          <p className="text-[15px] font-medium text-gray-500 dark:text-gray-400" dangerouslySetInnerHTML={{ __html: t("Félicitations, votre CV a été<br />généré avec succès.") }} />
        </motion.div>

        {/* PDF File Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full mb-6"
        >
          <GlassButton
            as="div"
            size="none"
            className="w-full rounded-[20px] border border-white/40 dark:border-white/[0.12] shadow-sm"
            contentClassName="flex items-center gap-4 p-4"
          >
            <div className="w-12 h-12 bg-petrol/5 dark:bg-white/8 rounded-xl flex items-center justify-center shrink-0 border border-white/20 dark:border-white/10">
              <FileText className="w-6 h-6 text-petrol/60 dark:text-gray-300" />
            </div>
            <div className="flex flex-col flex-1 min-w-0 text-left">
              <span className="text-[15px] font-bold text-petrol dark:text-gray-100 truncate">
                {fileName}
              </span>
              <span className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-0.5">
                PDF · 245 KB
              </span>
            </div>
          </GlassButton>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="w-full flex flex-col gap-3"
        >
          <button className="w-full flex items-center justify-center gap-2 bg-petrol dark:bg-white/10 text-white rounded-2xl py-4 font-bold text-[15px] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md">
            <Download className="w-5 h-5" />
            {t('Télécharger')}
          </button>
          
          <button className="w-full flex items-center justify-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-petrol dark:text-gray-200 rounded-2xl py-4 font-bold text-[15px] hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm">
            <Printer className="w-5 h-5" />
            {t('Imprimer')}
          </button>

          <button 
            onClick={onRestart}
            className="w-full flex items-center justify-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-petrol dark:text-gray-200 rounded-2xl py-4 font-bold text-[15px] hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            {t('Créer un nouveau CV')}
          </button>
        </motion.div>

      </div>

      {/* Footer Logo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="shrink-0 mt-8 flex flex-col items-center gap-2"
      >
        <span className="text-[13px] font-medium text-gray-400 dark:text-gray-500">
          {t("Merci d'avoir utilisé")}
        </span>
        <div className="relative h-6 w-24 opacity-80 dark:opacity-100 dark:brightness-200 dark:grayscale">
          <Image
            src="/images/LOGO_UJUZAI_HD.png"
            alt="UjuzAI"
            fill
            sizes="96px"
            className="object-contain"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
