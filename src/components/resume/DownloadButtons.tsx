import React from 'react';
import { Download, Printer, RotateCw, Sparkles } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface DownloadButtonsProps {
  onDownload: () => void;
  onPrint: () => void;
  onRegenerate?: () => void;
  isGenerating: boolean;
}

export const DownloadButtons: React.FC<DownloadButtonsProps> = ({
  onDownload,
  onPrint,
  onRegenerate,
  isGenerating,
}) => {
  const { t } = useTranslation();

  return (
    <div className="w-full flex flex-col gap-2.5">
      {/* Download Button (Gold Accent) */}
      <button
        disabled={isGenerating}
        onClick={onDownload}
        className={`w-full py-3.5 rounded-2xl bg-gradient-to-r from-gold to-yellow-400 text-white font-bold text-[14px] shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer border-none ${
          isGenerating ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {isGenerating ? (
          <RotateCw className="w-4 h-4 animate-spin" />
        ) : (
          <Download className="w-4 h-4" />
        )}
        {t('Télécharger le CV')}
      </button>

      {/* Print Button (Ghost / Petrol) */}
      <button
        disabled={isGenerating}
        onClick={onPrint}
        className={`w-full py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-petrol dark:text-gray-250 font-bold text-[14px] hover:bg-gray-50 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer ${
          isGenerating ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        <Printer className="w-4 h-4" />
        {t('Imprimer le CV')}
      </button>

      {/* Optional Regenerate Button */}
      {onRegenerate && (
        <button
          disabled={isGenerating}
          onClick={onRegenerate}
          className="w-full py-2.5 rounded-xl border border-dashed border-gray-300 dark:border-white/10 text-gray-400 hover:text-petrol dark:hover:text-gray-200 text-xs font-semibold hover:border-petrol dark:hover:border-white/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer bg-transparent"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
          {t('Régénérer le PDF')}
        </button>
      )}
    </div>
  );
};
export default DownloadButtons;
