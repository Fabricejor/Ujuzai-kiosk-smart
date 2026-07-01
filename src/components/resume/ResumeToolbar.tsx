import React from 'react';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface ResumeToolbarProps {
  pageNumber: number;
  numPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  fileName?: string;
}

export const ResumeToolbar: React.FC<ResumeToolbarProps> = ({
  pageNumber,
  numPages,
  onPrevPage,
  onNextPage,
  fileName = 'CV_Document.pdf',
}) => {
  const { t } = useTranslation();

  return (
    <div className="w-full flex items-center justify-between bg-white/40 dark:bg-white/[0.02] border border-gray-250/60 dark:border-white/5 px-4 py-2.5 rounded-2xl shrink-0 shadow-sm backdrop-blur-md">
      {/* File Name Info */}
      <div className="flex items-center gap-2 min-w-0">
        <FileText className="w-4 h-4 text-petrol shrink-0" />
        <span className="text-[11.5px] font-bold text-petrol dark:text-gray-200 truncate max-w-[150px] md:max-w-[200px]">
          {fileName}
        </span>
      </div>

      {/* Pages Navigation */}
      {numPages > 1 && (
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevPage}
            disabled={pageNumber <= 1}
            className="p-1 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none cursor-pointer border-none bg-transparent"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <span className="text-[11px] font-bold text-petrol dark:text-gray-300">
            {pageNumber} / {numPages}
          </span>

          <button
            onClick={onNextPage}
            disabled={pageNumber >= numPages}
            className="p-1 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none cursor-pointer border-none bg-transparent"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
export default ResumeToolbar;
