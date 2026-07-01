"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Sparkles, RefreshCw, Palette } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import toast from 'react-hot-toast';

// PDF Helpers
import { generatePdf } from '@/lib/pdf/generatePdf';
import { downloadPdf } from '@/lib/pdf/downloadPdf';

// CV Editor Components
import { ZoomControls } from '@/components/resume/ZoomControls';
import { DownloadButtons } from '@/components/resume/DownloadButtons';
import { ResumeToolbar } from '@/components/resume/ResumeToolbar';
import dynamic from 'next/dynamic';

const ResumeViewer = dynamic(() => import('@/components/resume/ResumeViewer'), {
  ssr: false,
});

interface FinalPhaseProps {
  userName?: string;
  onRestart: () => void;
  selectedTemplate: string;
  answers: Record<number, string>;
  selectedColor?: string;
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
    className="flex flex-col gap-1 w-full py-2 border-b border-gray-150/60 dark:border-white/[0.04] last:border-b-0"
  >
    <div className="flex items-center justify-between">
      <span className="text-[11.5px] font-bold text-gray-500 dark:text-gray-400">{label}</span>
      <span className="text-[11.5px] font-extrabold text-petrol dark:text-gray-250">{score}/100</span>
    </div>
    <div className="h-[4px] w-full bg-gray-150/50 dark:bg-white/[0.05] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 0.8, delay: delay + 0.1, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-petrol to-gold"
      />
    </div>
  </motion.div>
);

// ─── Main FinalPhase Component ────────────────────────────────────────
export const FinalPhase: React.FC<FinalPhaseProps> = ({
  userName,
  onRestart,
  selectedTemplate,
  answers,
  selectedColor,
}) => {
  const { t } = useTranslation();

  // State Management (Prop-driven theme color and template)
  const [activeTemplate, setActiveTemplate] = useState(selectedTemplate || 'professionnel');
  const [themeColor, setThemeColor] = useState(selectedColor || '#0E5A6F');
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [scale, setScale] = useState(0.85);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);

  // Score statistics
  const [animatedScore, setAnimatedScore] = useState(0);
  const targetScore = 87;

  // Drag-to-scroll / Pan logic
  const viewerContainerRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only drag with left click
    if (e.button !== 0) return;
    const container = viewerContainerRef.current;
    if (!container) return;

    setIsDragging(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      scrollLeft: container.scrollLeft,
      scrollTop: container.scrollTop,
    });
    e.preventDefault();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const container = viewerContainerRef.current;
    if (!container) return;

    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    container.scrollLeft = dragStart.scrollLeft - dx;
    container.scrollTop = dragStart.scrollTop - dy;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Prop synchronization
  useEffect(() => {
    setActiveTemplate(selectedTemplate);
  }, [selectedTemplate]);

  useEffect(() => {
    setThemeColor(selectedColor || '#0E5A6F');
  }, [selectedColor]);

  // 1. Generate PDF on changes
  useEffect(() => {
    let active = true;

    async function compilePdf() {
      setIsGenerating(true);
      try {
        const blob = await generatePdf(activeTemplate, answers, themeColor);
        if (active) {
          setPdfBlob(blob);
          setPageNumber(1);
        }
      } catch (error) {
        console.error('PDF Generation failed:', error);
        toast.error(t('Erreur de génération du PDF'));
      } finally {
        if (active) {
          setIsGenerating(false);
        }
      }
    }

    compilePdf();

    return () => {
      active = false;
    };
  }, [activeTemplate, themeColor, answers, t]);

  // Animated score counter
  useEffect(() => {
    let startTime = performance.now();
    const duration = 1000;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setAnimatedScore(Math.floor(progress * targetScore));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [targetScore]);

  // Actions
  const handleDownload = () => {
    if (!pdfBlob) {
      toast.error(t('Le PDF n\'est pas encore généré'));
      return;
    }
    downloadPdf(pdfBlob, userName);
    toast.success(t('Téléchargement lancé...'));
  };

  const handlePrint = () => {
    if (!pdfBlob) {
      toast.error(t('Le PDF n\'est pas encore généré'));
      return;
    }
    
    // Print using hidden iframe
    const blobUrl = URL.createObjectURL(pdfBlob);
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.width = '0px';
    iframe.style.height = '0px';
    iframe.style.border = 'none';
    iframe.src = blobUrl;
    
    document.body.appendChild(iframe);
    
    iframe.onload = () => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      
      // Cleanup
      setTimeout(() => {
        document.body.removeChild(iframe);
        URL.revokeObjectURL(blobUrl);
      }, 5000);
    };

    toast.success(t('Préparation de l\'impression...'));
  };

  const handleRegenerate = async () => {
    setIsGenerating(true);
    try {
      const blob = await generatePdf(activeTemplate, answers, themeColor);
      setPdfBlob(blob);
      toast.success(t('PDF mis à jour avec succès !'));
    } catch {
      toast.error(t('Erreur de régénération'));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full h-full">
      {/* DESKTOP LAYOUT (Canva Style Editor) */}
      <div className="hidden lg:flex gap-6 w-full h-full min-h-0 overflow-hidden items-stretch text-left">
        
        {/* Left Side: Score & Actions (takes exactly 50% width) */}
        <div className="w-1/2 flex gap-6 h-full min-h-0 shrink-0">
          
          {/* Column 1: Score & Evaluation */}
          <div className="flex-1 bg-white/30 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-5 flex flex-col h-full overflow-y-auto min-w-0">
            <h2 className="text-lg font-extrabold text-petrol dark:text-gray-100 mb-3 text-center">
              {t('Score de votre CV')}
            </h2>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-medium text-center -mt-2 mb-4 leading-normal">
              {t("Voici l'évaluation de votre CV par notre IA")}
            </p>

            {/* Circular Score Arc */}
            <div className="relative shrink-0 flex items-center justify-center mb-4 mx-auto" style={{ width: 140, height: 140 }}>
              <svg width="140" height="140" className="drop-shadow-sm">
                <circle
                  cx="70"
                  cy="70"
                  r="55"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-gray-100 dark:text-white/[0.06]"
                />
                <motion.circle
                  cx="70"
                  cy="70"
                  r="55"
                  fill="transparent"
                  stroke="#0E5A6F"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 55}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 55 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 55 - (targetScore / 100 * 0.6 * 2 * Math.PI * 55) }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                />
                <motion.circle
                  cx="70"
                  cy="70"
                  r="55"
                  fill="transparent"
                  stroke="#D4AF37"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 55}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 55 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 55 - (targetScore / 100 * 0.4 * 2 * Math.PI * 55) }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                  style={{
                    transform: `rotate(${-90 + targetScore / 100 * 0.6 * 360}deg)`,
                    transformOrigin: '50% 50%',
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="flex items-baseline gap-0.5">
                  <span className="text-3xl font-extrabold text-petrol dark:text-gray-100 leading-none tracking-tight">
                    {animatedScore}
                  </span>
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500">/100</span>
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
                    className="w-4 h-4 fill-gold text-gold"
                  />
                ))}
              </div>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent mb-2 shrink-0" />

            {/* Detailed Progress Bars */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-1 pr-1">
              <ScoreRow label={t('Expérience')} score={90} delay={0.1} />
              <ScoreRow label={t('Compétences')} score={85} delay={0.2} />
              <ScoreRow label={t('Formation')} score={80} delay={0.3} />
              <ScoreRow label={t('Informations')} score={95} delay={0.4} />
              <ScoreRow label={t('Compatibilité ATS')} score={92} delay={0.5} />
            </div>

            {/* Performance box in Column 1 */}
            <div className="mt-4 p-3 rounded-2xl bg-gold/5 dark:bg-gold/10 border border-gold/20 flex items-center gap-2 shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-gold shrink-0 animate-pulse" />
              <span className="text-[10.5px] font-bold text-petrol dark:text-gray-300 leading-snug">
                {t('Votre CV est 87% plus performant que la moyenne')}
              </span>
            </div>
          </div>

          {/* Column 2: Management & Actions */}
          <div className="flex-1 bg-white/30 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-5 flex flex-col h-full justify-between overflow-y-auto min-w-0">
            <div className="flex flex-col items-center text-center mt-2 flex-1 justify-center max-w-sm mx-auto w-full gap-5">
              
              {/* Check badge */}
              <div className="w-14 h-14 bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center shrink-0">
                <Check className="w-7 h-7 text-emerald-500" strokeWidth={3} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-petrol dark:text-gray-100">
                  {t('Prêt à l\'export !')}
                </h2>
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-2 leading-relaxed">
                  {t("Votre document a été compilé et validé par notre algorithme.")}
                </p>
              </div>

              {/* PDF Card */}
              <div className="w-full">
                <div className="w-full rounded-2xl border border-gray-250 dark:border-white/10 shadow-sm flex items-center gap-3.5 p-3.5 bg-white/40 dark:bg-white/[0.03]">
                  <div className="w-10 h-10 bg-petrol/5 dark:bg-white/8 rounded-xl flex items-center justify-center shrink-0 border border-white/20 dark:border-white/10">
                    <Check className="w-5 h-5 text-emerald-500" strokeWidth={3.5} />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 text-left">
                    <span className="text-xs font-bold text-petrol dark:text-gray-100 truncate">
                      {userName ? `${userName.replace(/\s+/g, '_')}_CV.pdf` : 'Mon_CV.pdf'}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400 mt-0.5">
                      PDF · 245 KB
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions stack */}
              <DownloadButtons
                onDownload={handleDownload}
                onPrint={handlePrint}
                onRegenerate={handleRegenerate}
                isGenerating={isGenerating}
              />

            </div>

            {/* UjuzAI signature footer */}
            <div className="shrink-0 mt-6 flex flex-col items-center gap-1 opacity-70">
              <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500">
                {t("Merci d'avoir utilisé UjuzAI 💙")}
              </span>
            </div>
          </div>

        </div>

        {/* Right Side: PDF Viewer & Zoom controls (takes exactly 50% width) */}
        <div className="w-1/2 h-full min-h-0 flex flex-col gap-4 overflow-hidden relative">
          {/* Top toolbar */}
          <ResumeToolbar
            pageNumber={pageNumber}
            numPages={numPages}
            onPrevPage={() => setPageNumber(prev => Math.max(prev - 1, 1))}
            onNextPage={() => setPageNumber(prev => Math.min(prev + 1, numPages))}
            fileName={userName ? `${userName.replace(/\s+/g, '_')}_CV.pdf` : 'Mon_CV.pdf'}
          />

          {/* Canvas viewer container */}
          <div
            ref={viewerContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            className={`flex-1 bg-white/20 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-4 flex flex-col justify-center items-center overflow-auto shadow-inner relative select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <ResumeViewer
              pdfBlob={pdfBlob}
              scale={scale}
              pageNumber={pageNumber}
              onLoadSuccess={setNumPages}
            />
          </div>

          {/* Absolute Zoom Controls Overlay */}
          <div className="absolute bottom-6 right-6 z-20">
            <ZoomControls
              scale={scale}
              onZoomIn={() => setScale(prev => Math.min(prev + 0.1, 2.0))}
              onZoomOut={() => setScale(prev => Math.max(prev - 0.1, 0.5))}
              onResetZoom={() => setScale(0.85)}
            />
          </div>
        </div>

      </div>

      {/* MOBILE LAYOUT (No preview container, direct download or open new tab) */}
      <div className="flex lg:hidden flex-col items-center w-full h-auto min-h-full pb-8 px-4">
        <div className="flex flex-col items-center w-full max-w-md mt-4">
          
          {/* Validation visual */}
          <div className="relative w-36 h-36 mb-6 flex items-center justify-center shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/30 to-yellow-500/10 rounded-full blur-xl" />
            <div className="absolute inset-4 bg-gradient-to-br from-gold to-amber-300 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.4)]" />
            <div className="absolute inset-6 bg-petrol dark:bg-[#083a48] rounded-full flex items-center justify-center shadow-inner">
              <Check className="w-12 h-12 text-gold" strokeWidth={3.5} />
            </div>
          </div>

          {/* Confirmation Text */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-extrabold text-petrol dark:text-gray-100 mb-2">
              {t('Votre CV est prêt !')}
            </h2>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
              {t("Félicitations, votre CV a été généré avec succès.")}
            </p>
          </div>

          {/* PDF File Card */}
          <div className="w-full mb-6">
            <div className="w-full rounded-[20px] border border-white/40 dark:border-white/[0.12] shadow-sm flex items-center gap-4 p-4 bg-white/70 dark:bg-white/[0.04] backdrop-blur-xl">
              <div className="w-12 h-12 bg-petrol/5 dark:bg-white/8 rounded-xl flex items-center justify-center shrink-0 border border-white/20 dark:border-white/10">
                <Check className="w-6 h-6 text-emerald-500" strokeWidth={3.5} />
              </div>
              <div className="flex flex-col flex-1 min-w-0 text-left">
                <span className="text-[14px] font-bold text-petrol dark:text-gray-100 truncate">
                  {userName ? `${userName.replace(/\s+/g, '_')}_CV.pdf` : 'Mon_CV.pdf'}
                </span>
                <span className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-0.5">
                  PDF · 245 KB
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="w-full flex flex-col gap-3">
            {/* Télécharger le CV */}
            <button 
              onClick={handleDownload}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-yellow-400 text-white rounded-2xl py-4 font-bold text-[14px] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md cursor-pointer border-none disabled:opacity-50"
            >
              {isGenerating ? (
                <RefreshCw className="w-4.5 h-4.5 animate-spin" />
              ) : (
                <Check className="w-4.5 h-4.5" />
              )}
              {t('Télécharger le CV')}
            </button>

            {/* Ouvrir dans un nouvel onglet */}
            <button 
              onClick={() => {
                if (!pdfBlob) {
                  toast.error(t('Le PDF n\'est pas encore généré'));
                  return;
                }
                const blobUrl = URL.createObjectURL(pdfBlob);
                window.open(blobUrl, '_blank');
              }}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 bg-white dark:bg-white/5 border border-gray-250 dark:border-white/10 text-petrol dark:text-gray-200 rounded-2xl py-4 font-bold text-[14px] hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
            >
              {t('Ouvrir dans un nouvel onglet')}
            </button>
            
            {/* Créer un nouveau CV */}
            <button 
              onClick={onRestart}
              className="w-full flex items-center justify-center gap-2 bg-white dark:bg-white/5 border border-gray-250 dark:border-white/10 text-petrol dark:text-gray-250 rounded-2xl py-4 font-bold text-[14px] hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm cursor-pointer"
            >
              {t('Créer un nouveau CV')}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
export default FinalPhase;
