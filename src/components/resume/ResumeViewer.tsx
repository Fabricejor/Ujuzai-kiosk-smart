"use client";

import React, { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Loader2 } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

// Configure the PDF worker from unpkg CDN for maximum compatibility
if (typeof window !== 'undefined') {
  pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version || '4.8.69'}/build/pdf.worker.min.mjs`;
}

interface ResumeViewerProps {
  pdfBlob: Blob | null;
  scale: number;
  pageNumber: number;
  onLoadSuccess: (numPages: number) => void;
}

export const ResumeViewer: React.FC<ResumeViewerProps> = ({
  pdfBlob,
  scale,
  pageNumber,
  onLoadSuccess,
}) => {
  const { t } = useTranslation();
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  // Convert PDF Blob to Object URL for react-pdf loading
  useEffect(() => {
    if (!pdfBlob) {
      setFileUrl(null);
      return;
    }
    const url = URL.createObjectURL(pdfBlob);
    setFileUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [pdfBlob]);

  const handleDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    onLoadSuccess(numPages);
  };

  if (!fileUrl) {
    return (
      <div className="w-full h-[580px] bg-slate-100/50 dark:bg-white/[0.01] border border-dashed border-gray-250 dark:border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-petrol animate-spin" />
        <span className="text-xs font-bold text-petrol/60 dark:text-gray-400">
          {t('Chargement du CV...')}
        </span>
      </div>
    );
  }

  return (
    <div className="w-full flex items-center justify-center p-2 min-h-0 bg-transparent overflow-hidden">
      <div className="shadow-lg border border-gray-200 dark:border-white/15 rounded-2xl overflow-hidden bg-white">
        <Document
          file={fileUrl}
          onLoadSuccess={handleDocumentLoadSuccess}
          loading={
            <div className="w-[450px] h-[640px] flex items-center justify-center gap-2.5">
              <Loader2 className="w-6 h-6 text-petrol animate-spin" />
              <span className="text-xs font-bold text-petrol">{t('Rendu du document...')}</span>
            </div>
          }
          error={
            <div className="w-[450px] h-[640px] flex items-center justify-center text-xs font-bold text-red-500">
              {t('Erreur de rendu PDF')}
            </div>
          }
        >
          <Page
            pageNumber={pageNumber}
            scale={scale}
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        </Document>
      </div>
    </div>
  );
};
export default ResumeViewer;
