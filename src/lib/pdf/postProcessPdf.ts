import { PDFDocument, rgb } from 'pdf-lib';

export interface PostProcessOptions {
  addWatermark?: boolean;
  addPageNumbers?: boolean;
  addLogo?: boolean;
  watermarkText?: string;
}

/**
 * Post-processes a PDF Blob using pdf-lib to add watermarks, page numbers, logos, etc.
 * This runs downstream of the primary react-pdf generation.
 */
export async function postProcessPdf(
  pdfBlob: Blob,
  options: PostProcessOptions = { addWatermark: true, addPageNumbers: true }
): Promise<Blob> {
  try {
    const pdfBytes = await pdfBlob.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();

    if (pages.length === 0) return pdfBlob;

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      const { width, height } = page.getSize();

      // 1. Watermark at the bottom left
      if (options.addWatermark) {
        const text = options.watermarkText || 'Genere par UjuzAI';
        page.drawText(text, {
          x: 25,
          y: 15,
          size: 7,
          color: rgb(0.55, 0.6, 0.65), // slate gray
        });
      }

      // 2. Page Numbers at the bottom right
      if (options.addPageNumbers) {
        page.drawText(`Page ${i + 1} / ${pages.length}`, {
          x: width - 75,
          y: 15,
          size: 7,
          color: rgb(0.55, 0.6, 0.65),
        });
      }

      // 3. Mini Logo or Tag Placeholder
      if (options.addLogo) {
        // Draw a tiny decorative blue/gold rectangle on the top edge
        page.drawRectangle({
          x: 0,
          y: height - 4,
          width: width,
          height: 4,
          color: rgb(0.05, 0.35, 0.43), // #0E5A6F petrol
        });
      }
    }

    const modifiedPdfBytes = await pdfDoc.save();
    return new Blob([modifiedPdfBytes as any], { type: 'application/pdf' });
  } catch (error) {
    console.error('Error during pdf-lib post processing:', error);
    // If post-processing fails, gracefully return the unmodified blob
    return pdfBlob;
  }
}
