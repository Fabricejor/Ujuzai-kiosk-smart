import { saveAs } from 'file-saver';

/**
 * Initiates a client-side download of the generated PDF blob.
 * It uses the user's name to generate the appropriate filename: [Nom_Prenom]_CV.pdf.
 */
export function downloadPdf(blob: Blob, userName?: string): void {
  const normalizedName = userName
    ? userName.trim().replace(/\s+/g, '_')
    : 'Mon';
  const fileName = `${normalizedName}_CV.pdf`;
  saveAs(blob, fileName);
}
export default downloadPdf;
