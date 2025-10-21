import * as pdfjsLib from 'pdfjs-dist';
import type { ParsedData } from '@/components/ParsedResults';

// Configure PDF.js worker (bundled to avoid CORS/version issues)
import workerSrc from 'pdfjs-dist/build/pdf.worker.mjs?url';
pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

// Patterns for different credit card issuers and data extraction
const patterns = {
  issuers: [
    { name: 'American Express', regex: /american\s*express|amex/i },
    { name: 'Visa', regex: /visa/i },
    { name: 'Mastercard', regex: /mastercard|master\s*card/i },
    { name: 'Discover', regex: /discover/i },
    { name: 'Chase', regex: /chase/i },
  ],
  cardNumber: /(?:card|account)(?:\s*number)?[:\s]*(?:x+|\*+)?(\d{4})/i,
  billingCycle: /(?:billing\s*period|statement\s*period|cycle)[:\s]*(\d{1,2}\/\d{1,2}\/\d{2,4})\s*(?:to|-)\s*(\d{1,2}\/\d{1,2}\/\d{2,4})/i,
  paymentDue: /(?:payment\s*due|due\s*date)[:\s]*(\d{1,2}\/\d{1,2}\/\d{2,4})/i,
  totalBalance: /(?:total\s*balance|new\s*balance|balance\s*due|amount\s*due)[:\s]*\$?([0-9,]+\.?\d{0,2})/i,
  transactions: /(\d{1,2}\/\d{1,2})\s+(.+?)\s+\$?([0-9,]+\.\d{2})/g,
};

export async function parsePDF(file: File): Promise<ParsedData> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    let fullText = '';
    
    // Extract text from all pages
    for (let i = 1; i <= Math.min(pdf.numPages, 3); i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += pageText + '\n';
    }

    console.log('Extracted text:', fullText.substring(0, 500));

    // Parse data
    const parsedData: ParsedData = {};

    // Detect issuer
    for (const issuer of patterns.issuers) {
      if (issuer.regex.test(fullText)) {
        parsedData.issuer = issuer.name;
        break;
      }
    }

    // Extract card last 4 digits
    const cardMatch = fullText.match(patterns.cardNumber);
    if (cardMatch) {
      parsedData.cardLast4 = cardMatch[1];
    }

    // Extract billing cycle
    const billingMatch = fullText.match(patterns.billingCycle);
    if (billingMatch) {
      parsedData.billingCycle = `${billingMatch[1]} - ${billingMatch[2]}`;
    }

    // Extract payment due date
    const dueMatch = fullText.match(patterns.paymentDue);
    if (dueMatch) {
      parsedData.paymentDueDate = dueMatch[1];
    }

    // Extract total balance
    const balanceMatch = fullText.match(patterns.totalBalance);
    if (balanceMatch) {
      parsedData.totalBalance = `$${balanceMatch[1]}`;
    }

    // Extract transactions
    const transactions: Array<{ date: string; description: string; amount: string }> = [];
    const transactionMatches = fullText.matchAll(patterns.transactions);
    
    for (const match of transactionMatches) {
      transactions.push({
        date: match[1],
        description: match[2].trim(),
        amount: `$${match[3]}`,
      });
    }

    if (transactions.length > 0) {
      parsedData.transactions = transactions;
    }

    return parsedData;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse PDF. Please ensure the file is a valid credit card statement.');
  }
}
