import React from 'react';
import { Document, Page } from '@react-pdf/renderer';
import { Professional } from '@/templates/Professional';
import { Minimal } from '@/templates/Minimal';
import { Creative } from '@/templates/Creative';
import { Technical } from '@/templates/Technical';

interface ResumeDocumentProps {
  templateId: string;
  answers: Record<number, string>;
  themeColor?: string;
}

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({ templateId, answers, themeColor }) => {
  let TemplateComponent = Professional;

  if (templateId === 'creatif') {
    TemplateComponent = Creative;
  } else if (templateId === 'minimaliste') {
    TemplateComponent = Minimal;
  } else if (templateId === 'technique') {
    TemplateComponent = Technical;
  }

  return (
    <Document>
      <Page size="A4">
        <TemplateComponent answers={answers} themeColor={themeColor} />
      </Page>
    </Document>
  );
};
export default ResumeDocument;
