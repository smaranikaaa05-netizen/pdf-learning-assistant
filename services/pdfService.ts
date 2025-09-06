import * as pdfjsLib from 'pdfjs-dist';
import { TextItem } from 'pdfjs-dist/types/src/display/api';

// Set the workerSrc to load the PDF worker from a CDN. This is required for pdf.js to work in a web environment.
// Using 'any' to avoid TypeScript compilation issues with the dynamic import.
(pdfjsLib as any).GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.mjs';

export const extractTextFromPdf = async (file: File): Promise<string> => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        const numPages = pdf.numPages;
        let fullText = '';

        for (let i = 1; i <= numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            // Using type assertion because items property exists on TextContent
            const pageText = (textContent.items as TextItem[]).map(item => item.str).join(' ');
            fullText += pageText + '\n';
        }

        return fullText;
    } catch (error) {
        console.error('Error extracting text from PDF:', error);
        if (error instanceof Error) {
             throw new Error(`Failed to read PDF file: ${error.message}`);
        }
        throw new Error('An unknown error occurred while processing the PDF.');
    }
};
