"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Download, Printer, Plus, FileText, Star, Sparkles, Phone, MapPin, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/useTranslation';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import toast from 'react-hot-toast';

interface FinalPhaseProps {
  userName?: string;
  onRestart: () => void;
  selectedTemplate: string;
  answers: Record<number, string>;
}

// ─── Score Row Helper ───────────────────────────────────────────────
interface ScoreRowProps {
  label: string;
  score: number;
  delay: number;
}

const ScoreRow: React.FC<ScoreRowProps> = ({ label, score, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="flex flex-col gap-1.5 w-full py-2.5 border-b border-gray-100/60 dark:border-white/[0.06] last:border-b-0"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13px] font-semibold text-gray-600 dark:text-gray-300">{label}</span>
      <span className="text-[13px] font-bold text-petrol dark:text-gray-100">{score}/100</span>
    </div>
    <div className="h-[5px] w-full bg-gray-100 dark:bg-white/[0.06] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-petrol to-gold"
      />
    </div>
  </motion.div>
);

// ─── CV Preview Sub-component ─────────────────────────────────────────
interface CVPreviewProps {
  selectedTemplate: string;
  answers: Record<number, string>;
}

const CVPreview: React.FC<CVPreviewProps> = ({ selectedTemplate, answers }) => {
  const name = answers[1] || "Mamadou Diop";
  const phone = answers[2] || "+221 77 123 45 67";
  const address = answers[3] || "Dakar, Sénégal";
  const degree = answers[4] || "Master en Informatique";
  const profession = answers[5] || "Développeur Full Stack";

  if (selectedTemplate === 'creatif') {
    return (
      <div className="w-full min-h-[720px] h-auto bg-[#fafaf9] dark:bg-[#1c1917] text-stone-850 dark:text-stone-150 flex flex-col rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-md">
        {/* Header */}
        <div className="bg-gradient-to-r from-gold to-[#E5C158] dark:from-[#bfa132] dark:to-[#d4b037] p-5 flex items-center gap-4 shrink-0 text-white">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center p-1 border border-white/30 shrink-0">
            <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <h3 className="text-lg font-extrabold uppercase tracking-wide leading-tight">{name}</h3>
            <span className="text-xs font-bold text-white/90 uppercase tracking-widest mt-1">{profession}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 flex flex-col gap-4 text-left text-xs leading-relaxed">
          {/* Section 1 */}
          <div>
            <h4 className="text-[13px] font-extrabold text-[#D4AF37] uppercase tracking-wider mb-2 border-b border-stone-200 dark:border-stone-800 pb-1">
              Profil Professionnel
            </h4>
            <p className="text-stone-500 dark:text-stone-400 font-medium">
              Professionnel passionné et diplômé d'un {degree}. Spécialisé en tant que {profession}, avec une forte motivation pour concevoir des solutions performantes et innovantes basées sur des technologies modernes.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h4 className="text-[13px] font-extrabold text-[#0E5A6F] uppercase tracking-wider mb-2 border-b border-stone-200 dark:border-stone-800 pb-1">
              Expérience
            </h4>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-bold">
                <span className="text-stone-750 dark:text-stone-300">{profession}</span>
                <span className="text-stone-400 font-semibold">Présent</span>
              </div>
              <p className="text-stone-500 dark:text-stone-400 font-medium">
                Conception, développement et maintenance d'applications adaptées aux besoins de l'entreprise. Optimisation des performances des bases de données et interface utilisateur.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div>
            <h4 className="text-[13px] font-extrabold text-[#D4AF37] uppercase tracking-wider mb-2 border-b border-stone-200 dark:border-stone-800 pb-1">
              Contact & Infos
            </h4>
            <div className="flex flex-col gap-2 font-medium text-stone-500 dark:text-stone-400 mt-1">
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#0E5A6F]" /> {phone}</div>
              <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#0E5A6F]" /> {address}</div>
              <div className="flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5 text-[#0E5A6F]" /> {degree}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedTemplate === 'minimaliste') {
    return (
      <div className="w-full min-h-[720px] h-auto bg-white dark:bg-[#121212] text-zinc-850 dark:text-zinc-150 flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 overflow-hidden shadow-md">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center shrink-0 mb-4">
          <h3 className="text-xl font-extrabold tracking-tight uppercase text-zinc-900 dark:text-zinc-100">{name}</h3>
          <span className="text-[13px] font-medium text-zinc-400 uppercase tracking-widest mt-1.5">{profession}</span>
          <div className="w-20 h-[1.5px] bg-[#D4AF37] mt-3" />
        </div>

        {/* Details Bar */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[11px] text-zinc-400 font-medium shrink-0 border-b border-zinc-105 dark:border-zinc-800 pb-4 mb-4">
          <span>{phone}</span>
          <span>•</span>
          <span>{address}</span>
          <span>•</span>
          <span>{degree}</span>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col gap-4 text-left text-xs leading-relaxed">
          {/* Section 1 */}
          <div>
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-zinc-900 dark:text-zinc-200 mb-2">
              Résumé
            </h4>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium">
              Profil minimaliste et orienté résultats. Fort d'une expertise acquise lors de mon cursus ({degree}), je propose mes services en tant que {profession} pour relever vos défis technologiques les plus complexes.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mt-1">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-zinc-900 dark:text-zinc-200 mb-2">
              Expérience professionnelle
            </h4>
            <div className="flex flex-col gap-2">
              <div>
                <div className="flex justify-between font-bold text-zinc-700 dark:text-zinc-300">
                  <span>{profession} Senior</span>
                  <span>2024 - Présent</span>
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium mt-1">
                  Développement d'architectures logicielles modernes, gestion des équipes de développement et mise en production continue.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mt-1">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-zinc-900 dark:text-zinc-200 mb-2">
              Formation
            </h4>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-zinc-700 dark:text-zinc-300">{degree}</span>
              <span className="text-zinc-400">Université Internationale</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedTemplate === 'technique') {
    return (
      <div className="w-full min-h-[720px] h-auto bg-[#f1f5f9] dark:bg-[#0b0f19] text-slate-850 dark:text-slate-100 flex rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md">
        {/* Left Mini Sidebar */}
        <div className="w-[24%] h-full bg-[#0f172a] dark:bg-[#030712] p-4 flex flex-col gap-4 text-white shrink-0">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center p-0.5 mx-auto border border-blue-500/30 shrink-0">
            <svg viewBox="0 0 24 24" className="w-full h-full text-blue-400" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <div className="flex flex-col gap-3 font-medium text-[10px] text-slate-400 text-left mt-2">
            <span className="text-[11px] font-extrabold text-[#D4AF37] uppercase">Contact</span>
            <div className="truncate">{phone}</div>
            <div className="truncate">{address}</div>
            <div className="truncate">{degree}</div>
          </div>
        </div>

        {/* Main Side */}
        <div className="flex-1 p-5 flex flex-col gap-4 text-left text-xs leading-relaxed">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3 shrink-0">
            <h3 className="text-lg font-extrabold uppercase text-slate-900 dark:text-slate-150">{name}</h3>
            <span className="text-xs font-bold text-blue-500 dark:text-blue-400 tracking-wider uppercase mt-1 block">{profession}</span>
          </div>

          {/* Body */}
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="text-[11px] font-extrabold text-[#0E5A6F] uppercase mb-1.5">Compétences Techniques</h4>
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                Maîtrise complète de l'ingénierie associée au poste de {profession}. Expérience avérée dans la livraison de projets critiques et dans l'exploitation de systèmes distribués de pointe.
              </p>
            </div>

            <div>
              <h4 className="text-[11px] font-extrabold text-[#0E5A6F] uppercase mb-1.5">Expérience Récente</h4>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-slate-700 dark:text-slate-300">{profession} - Tech Lead</span>
                <p className="text-slate-500 dark:text-slate-400 font-medium">
                  Architecture système, intégration d'APIs tierces et optimisation de la sécurité des serveurs.
                </p>
              </div>
            </div>

            {/* Tech Stack tags */}
            <div className="flex gap-1.5 mt-2 flex-wrap shrink-0">
              <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] text-blue-500 font-bold uppercase">React</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-500 font-bold uppercase">Node</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-500 font-bold uppercase">Python</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: Professionnel
  return (
    <div className="w-full min-h-[720px] h-auto bg-[#f8fafc] dark:bg-[#0f172a] text-slate-850 dark:text-slate-150 flex rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md">
      {/* Left Sidebar */}
      <div className="w-[32%] h-full bg-[#0E5A6F] p-4 flex flex-col gap-4 text-white shrink-0">
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center p-1 mx-auto border border-white/20 shrink-0">
          <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>

        <div className="flex flex-col gap-3 font-medium text-[10px] text-slate-300 text-left mt-2">
          <span className="text-[11px] font-extrabold text-[#D4AF37] uppercase">Contact</span>
          <div className="truncate">{phone}</div>
          <div className="truncate">{address}</div>
          <div className="truncate">{degree}</div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-5 flex flex-col gap-4 text-left text-xs leading-relaxed">
        {/* Name and Title Header */}
        <div className="flex flex-col border-b border-slate-100 dark:border-slate-800 pb-3 shrink-0">
          <h3 className="text-lg font-extrabold uppercase text-slate-900 dark:text-slate-150">{name}</h3>
          <span className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase mt-1">{profession}</span>
        </div>

        {/* Section 1: Profil */}
        <div>
          <h4 className="text-[11px] font-extrabold text-[#0E5A6F] dark:text-[#D4AF37] uppercase mb-1.5 border-b border-slate-100 dark:border-slate-800 pb-0.5">
            Profil Professionnel
          </h4>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Spécialisé en {profession}, avec de solides compétences et un diplôme de type {degree}. Volonté affirmée de contribuer au succès des équipes de développement.
          </p>
        </div>

        {/* Section 2: Expérience */}
        <div>
          <h4 className="text-[11px] font-extrabold text-[#0E5A6F] dark:text-[#D4AF37] uppercase mb-1.5 border-b border-slate-100 dark:border-slate-800 pb-0.5">
            Expérience Professionnelle
          </h4>
          <div className="flex flex-col gap-1.5">
            <span className="font-bold text-slate-700 dark:text-slate-300">{profession} - CDI</span>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Conception d'applications adaptées, analyse des besoins clients et déploiement cloud.
            </p>
          </div>
        </div>

        {/* Section 3: Formation */}
        <div>
          <h4 className="text-[11px] font-extrabold text-[#0E5A6F] dark:text-[#D4AF37] uppercase mb-1.5 border-b border-slate-100 dark:border-slate-800 pb-0.5">
            Formation
          </h4>
          <div className="flex flex-col gap-1">
            <span className="font-bold text-slate-700 dark:text-slate-300">{degree}</span>
            <span className="text-slate-400">Université de Dakar</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Main FinalPhase Component ────────────────────────────────────────
export const FinalPhase: React.FC<FinalPhaseProps> = ({ userName, onRestart, selectedTemplate, answers }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const targetScore = 87;

  // Animated counter for the main score
  useEffect(() => {
    let startTime: number;
    const duration = 1200;

    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setScore(Math.floor(easeProgress * targetScore));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [targetScore]);

  // SVG circle math
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const scorePercent = targetScore / 100;

  // Format filename
  const fileName = userName
    ? `${userName.replace(/\s+/g, '_')}_CV.pdf`
    : 'Mon_CV.pdf';

  return (
    <div className="w-full h-full">
      {/* DESKTOP 3-COLUMN LAYOUT */}
      <div className="hidden lg:flex gap-6 w-full h-full min-h-0 overflow-hidden items-stretch">
        
        {/* Left Side: Score & Actions (takes exactly 50%) */}
        <div className="w-1/2 flex gap-6 h-full min-h-0 shrink-0">
          {/* Column 1: Score */}
          <div className="flex-1 bg-white/30 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-5 flex flex-col h-full overflow-y-auto min-w-0">
            <h2 className="text-lg font-extrabold text-petrol dark:text-gray-100 mb-3 text-center">
              {t('Score de votre CV')}
            </h2>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-medium text-center -mt-2 mb-4 leading-normal">
              {t("Voici l'évaluation de votre CV par notre IA")}
            </p>

            {/* Circular Score Arc */}
            <div className="relative shrink-0 flex items-center justify-center mb-4 mx-auto" style={{ width: 150, height: 150 }}>
              <svg width="150" height="150" className="drop-shadow-sm">
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="11"
                  className="text-gray-100 dark:text-white/[0.06]"
                />
                <motion.circle
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke="#0E5A6F"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={`${circumference}`}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: circumference - (scorePercent * 0.6 * circumference) }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                />
                <motion.circle
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke="#D4AF37"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={`${circumference}`}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: circumference - (scorePercent * 0.4 * circumference) }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                  style={{
                    transform: `rotate(${-90 + scorePercent * 0.6 * 360}deg)`,
                    transformOrigin: '50% 50%',
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="flex items-baseline gap-0.5">
                  <span className="text-[40px] font-extrabold text-petrol dark:text-gray-100 leading-none tracking-tight">
                    {score}
                  </span>
                  <span className="text-sm font-bold text-gray-400 dark:text-gray-500">/100</span>
                </div>
              </div>
            </div>

            {/* Excellent ! + Stars */}
            <div className="flex flex-col items-center mb-4 shrink-0">
              <span className="text-sm font-bold text-petrol dark:text-gray-100 mb-1">
                {t('Excellent !')}
              </span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < 5 ? 'fill-gold text-gold' : 'fill-gold/20 text-gold/20'}`}
                  />
                ))}
              </div>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent mb-2 shrink-0" />

            {/* Flat progress list */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-1 pr-1">
              <ScoreRow label={t('Expérience')} score={90} delay={0.1} />
              <ScoreRow label={t('Compétences')} score={85} delay={0.2} />
              <ScoreRow label={t('Formation')} score={80} delay={0.3} />
              <ScoreRow label={t('Informations')} score={95} delay={0.4} />
              <ScoreRow label={t('Compatibilité ATS')} score={92} delay={0.5} />
            </div>

            {/* Performance Box */}
            <div className="mt-4 p-3 rounded-2xl bg-gold/5 dark:bg-gold/10 border border-gold/20 flex items-center gap-2.5 shrink-0 text-left">
              <Sparkles className="w-4 h-4 text-gold animate-pulse shrink-0" />
              <span className="text-[11px] font-bold text-petrol dark:text-gray-300 leading-snug">
                {t('Votre CV est 87% plus performant que la moyenne')}
              </span>
            </div>
          </div>

          {/* Column 2: Management & Actions */}
          <div className="flex-1 bg-white/30 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-5 flex flex-col h-full justify-between overflow-y-auto min-w-0">
            <div className="flex flex-col items-center text-center mt-2 flex-1 justify-center max-w-sm mx-auto w-full gap-4">
              
              {/* Animated Checkmark Badge */}
              <div className="w-16 h-16 bg-[#0E5A6F]/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl flex items-center justify-center shrink-0">
                <Check className="w-8 h-8 text-gold" strokeWidth={3.5} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-petrol dark:text-gray-100">
                  {t('Votre CV est prêt !')}
                </h2>
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-2 leading-relaxed">
                  {t("Félicitations, votre CV a été généré avec succès.")}
                </p>
              </div>

              {/* PDF Card */}
              <div className="w-full">
                <GlassButton
                  as="div"
                  size="none"
                  className="w-full rounded-2xl border border-white/40 dark:border-white/[0.12] shadow-sm"
                  contentClassName="flex items-center gap-3.5 p-3.5"
                >
                  <div className="w-10 h-10 bg-petrol/5 dark:bg-white/8 rounded-xl flex items-center justify-center shrink-0 border border-white/20 dark:border-white/10">
                    <FileText className="w-5 h-5 text-petrol/60 dark:text-gray-300" />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 text-left">
                    <span className="text-xs font-bold text-petrol dark:text-gray-100 truncate">
                      {fileName}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400 mt-0.5">
                      PDF · 245 KB
                    </span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-500" strokeWidth={3} />
                  </div>
                </GlassButton>
              </div>

              {/* Actions Stack */}
              <div className="w-full flex flex-col gap-2.5">
                <button 
                  onClick={() => {
                    toast.success(t("Téléchargement lancé..."));
                  }}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-gold to-yellow-400 text-white font-bold text-[14px] shadow-md hover:scale-[1.01] transition-transform flex items-center justify-center gap-2 cursor-pointer border-none"
                >
                  <Download className="w-4 h-4" />
                  {t('Télécharger le CV')}
                </button>

                <button 
                  onClick={() => {
                    toast.success(t("Impression lancée..."));
                    window.print();
                  }}
                  className="w-full py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-petrol dark:text-gray-200 font-bold text-[14px] hover:bg-gray-50 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {t('Imprimer le CV')}
                </button>

                <button 
                  onClick={onRestart}
                  className="w-full py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-petrol dark:text-gray-200 font-bold text-[14px] hover:bg-gray-50 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {t('Créer un nouveau CV')}
                </button>
              </div>
            </div>

            <div className="shrink-0 mt-6 flex flex-col items-center gap-1 opacity-80">
              <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500">
                {t("Merci d'avoir utilisé UjuzAI 💙")}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Rich CV Preview (takes exactly 50%) */}
        <div className="w-1/2 h-full min-h-0 flex overflow-y-auto scroll-smooth">
          <div className="w-full bg-white/20 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-5 flex flex-col min-h-[720px] h-auto shadow-inner pr-1.5">
            <CVPreview selectedTemplate={selectedTemplate} answers={answers} />
          </div>
        </div>

      </div>

      {/* MOBILE LAYOUT */}
      <div className="flex lg:hidden flex-col items-center w-full h-full pb-6 px-4">
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md">
          
          {/* Animated Checkmark Circle */}
          <div className="relative w-40 h-40 mb-8 flex items-center justify-center shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/30 to-yellow-500/10 rounded-full blur-xl" />
            <div className="absolute inset-4 bg-gradient-to-br from-gold to-amber-300 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.4)]" />
            <div className="absolute inset-6 bg-petrol dark:bg-[#083a48] rounded-full flex items-center justify-center shadow-inner">
              <Check className="w-14 h-14 text-gold" strokeWidth={3.5} />
            </div>
          </div>

          {/* Text */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-petrol dark:text-gray-100 mb-2">
              {t('Votre CV est prêt !')}
            </h2>
            <p className="text-[15px] font-medium text-gray-500 dark:text-gray-400" dangerouslySetInnerHTML={{ __html: t("Félicitations, votre CV a été<br />généré avec succès.") }} />
          </div>

          {/* PDF File Card */}
          <div className="w-full mb-6">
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
          </div>

          {/* Actions */}
          <div className="w-full flex flex-col gap-3">
            <button 
              onClick={() => toast.success(t("Téléchargement lancé..."))}
              className="w-full flex items-center justify-center gap-2 bg-petrol dark:bg-white/10 text-white rounded-2xl py-4 font-bold text-[15px] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md cursor-pointer border-none"
            >
              <Download className="w-5 h-5" />
              {t('Télécharger')}
            </button>
            
            <button 
              onClick={() => {
                toast.success(t("Impression lancée..."));
                window.print();
              }}
              className="w-full flex items-center justify-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-petrol dark:text-gray-200 rounded-2xl py-4 font-bold text-[15px] hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm cursor-pointer"
            >
              <Printer className="w-5 h-5" />
              {t('Imprimer')}
            </button>

            <button 
              onClick={onRestart}
              className="w-full flex items-center justify-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-petrol dark:text-gray-200 rounded-2xl py-4 font-bold text-[15px] hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              {t('Créer un nouveau CV')}
            </button>
          </div>

        </div>

        {/* Footer Logo */}
        <div className="shrink-0 mt-8 flex flex-col items-center gap-2">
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
        </div>
      </div>
    </div>
  );
};
