import React from 'react';
import { pdf } from '@react-pdf/renderer';
import { ResumeDocument } from '@/components/resume/ResumeDocument';
import { postProcessPdf } from './postProcessPdf';

/**
 * Generates a PDF Blob from a template ID and user questionnaire answers.
 * It first compiles the React component to a PDF Blob, then post-processes it using pdf-lib.
 */
export async function generatePdf(
  templateId: string,
  answers: Record<number, string>,
  themeColor?: string
): Promise<Blob> {
  try {
    // Generate React PDF Document
    const docElement = React.createElement(ResumeDocument, { templateId, answers, themeColor });
    const pdfStream = pdf(docElement as any);
    const rawBlob = await pdfStream.toBlob();

    // Post-process with pdf-lib (adds page numbers and decorative logo/bar)
    const processedBlob = await postProcessPdf(rawBlob, {
      addWatermark: true,
      addPageNumbers: true,
      addLogo: true,
    });

    return processedBlob;
  } catch (error) {
    console.error('Error in PDF generation process:', error);
    throw error;
  }
}
