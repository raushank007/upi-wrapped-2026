import Papa from 'papaparse';
import { categorizeMerchant, cleanMerchantName } from './categorizer';
import { UpiTransaction } from './types';

export class PdfPasswordError extends Error {
  reason: 'NEED_PASSWORD' | 'INCORRECT_PASSWORD';

  constructor(reason: 'NEED_PASSWORD' | 'INCORRECT_PASSWORD', message: string) {
    super(message);
    this.name = 'PdfPasswordError';
    this.reason = reason;
  }
}

function parseIndianAmount(val: unknown): number {
  if (typeof val === 'number') return isNaN(val) ? 0 : Math.abs(val);
  if (typeof val !== 'string') return 0;
  const cleaned = val
    .replace(/[₹,\s]/g, '')
    .replace(/^(rs\.?|inr)/i, '')
    .replace(/\(?(dr|cr)\)?$/i, '')
    .trim();
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : Math.abs(num);
}

function parseFlexibleDate(rawDate: string, rawTime?: string): Date {
  const combined = `${rawDate ?? ''} ${rawTime ?? ''}`.trim();
  if (!combined) return new Date(2026, 9, 15, 18, 0);

  // Try DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = combined.match(
    /(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?/i
  );
  if (dmyMatch) {
    const day = parseInt(dmyMatch[1], 10);
    const month = parseInt(dmyMatch[2], 10) - 1;
    let year = parseInt(dmyMatch[3], 10);
    if (year < 100) year += 2000;
    let hour = dmyMatch[4] ? parseInt(dmyMatch[4], 10) : 18;
    const min = dmyMatch[5] ? parseInt(dmyMatch[5], 10) : 0;
    const ampm = dmyMatch[7]?.toUpperCase();
    if (ampm === 'PM' && hour < 12) hour += 12;
    if (ampm === 'AM' && hour === 12) hour = 0;
    const d = new Date(year, month, day, hour, min);
    if (!isNaN(d.getTime())) return d;
  }

  // Try native Date parsing (handles "Nov 14, 2026 11:30 PM", "14 Nov 2026", ISO)
  const parsed = new Date(combined);
  if (!isNaN(parsed.getTime())) return parsed;

  return new Date(2026, 9, 15, 18, 0);
}

function findColumn(headers: string[], candidates: string[]): string | undefined {
  const lowerMap = new Map(headers.map((h) => [h.toLowerCase().trim(), h]));
  for (const cand of candidates) {
    if (lowerMap.has(cand)) return lowerMap.get(cand);
  }
  for (const h of headers) {
    const lh = h.toLowerCase();
    if (candidates.some((c) => lh.includes(c))) return h;
  }
  return undefined;
}

export function parseCsvFile(file: File): Promise<UpiTransaction[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data ?? [];
        const headers = results.meta.fields ?? [];

        if (rows.length === 0 || headers.length === 0) {
          reject(new Error('No rows found in CSV. Make sure it is a valid PhonePe or Paytm statement.'));
          return;
        }

        const dateCol = findColumn(headers, ['date', 'transaction date', 'txn date', 'time', 'value date']);
        const timeCol = findColumn(headers, ['time', 'txn time']);
        const merchantCol = findColumn(headers, [
          'transaction details',
          'narration',
          'description',
          'remarks',
          'particulars',
          'merchant',
          'paid to',
          'to',
          'details',
          'name',
        ]);
        const amountCol = findColumn(headers, ['amount', 'txn amount', 'transaction amount', 'inr']);
        const debitCol = findColumn(headers, ['debit', 'withdrawal', 'dr', 'paid', 'amount debited']);
        const creditCol = findColumn(headers, ['credit', 'deposit', 'cr', 'received', 'amount credited']);
        const typeCol = findColumn(headers, ['type', 'dr/cr', 'cr/dr', 'transaction type', 'status']);

        const transactions: UpiTransaction[] = [];

        rows.forEach((row, idx) => {
          const rawNarration = (merchantCol ? row[merchantCol] : '') || Object.values(row).join(' ');
          if (!rawNarration.trim()) return;

          // Skip failed/cancelled transactions if status says failed
          const typeVal = typeCol ? (row[typeCol] ?? '').toLowerCase() : '';
          if (typeVal.includes('fail') || typeVal.includes('cancel') || typeVal.includes('declined')) {
            return;
          }

          let amount = 0;
          let type: 'debit' | 'credit' = 'debit';

          if (debitCol || creditCol) {
            const dAmt = debitCol ? parseIndianAmount(row[debitCol]) : 0;
            const cAmt = creditCol ? parseIndianAmount(row[creditCol]) : 0;
            if (dAmt > 0) {
              amount = dAmt;
              type = 'debit';
            } else if (cAmt > 0) {
              amount = cAmt;
              type = 'credit';
            }
          }

          if (amount === 0 && amountCol) {
            const rawAmtStr = String(row[amountCol] ?? '');
            amount = parseIndianAmount(rawAmtStr);
            if (
              typeVal.includes('credit') ||
              typeVal === 'cr' ||
              rawAmtStr.trim().startsWith('+') ||
              /received from|refund|cashback/i.test(rawNarration)
            ) {
              type = 'credit';
            } else {
              type = 'debit';
            }
          }

          if (amount <= 0) return;

          const dateStr = dateCol ? row[dateCol] ?? '' : '';
          const timeStr = timeCol && timeCol !== dateCol ? row[timeCol] ?? '' : '';
          const date = parseFlexibleDate(dateStr, timeStr);
          const merchant = cleanMerchantName(rawNarration);

          transactions.push({
            id: `csv-${idx}`,
            date,
            merchant,
            rawNarration,
            amount,
            type,
            category: categorizeMerchant(rawNarration, amount),
          });
        });

        if (transactions.length === 0) {
          reject(
            new Error(
              'Could not detect UPI transactions in this CSV. Try Quick Manual Mode or check the export guide.'
            )
          );
          return;
        }

        resolve(transactions);
      },
      error: (err) => {
        reject(new Error(`CSV parse failed: ${err.message}`));
      },
    });
  });
}

function extractTransactionsFromPdfLines(lines: string[]): UpiTransaction[] {
  const transactions: UpiTransaction[] = [];
  const joined = lines.join('\n');

  // Regex for Indian dates: "14 Nov, 2026" | "Nov 14, 2026" | "14/11/2026" | "14-11-2026"
  const dateRegex =
    /(?:(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[,\s]+\d{2,4})|((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2}[,\s]+\d{2,4})|(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}))/i;
  const timeRegex = /(\d{1,2}:\d{2}\s*(?:AM|PM)?)/i;
  const amountRegex = /(?:₹|Rs\.?|INR)\s*([\d,]+(?:\.\d{1,2})?)/i;

  let currentDate = new Date(2026, 9, 15, 18, 0);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const dMatch = line.match(dateRegex);
    if (dMatch) {
      const tMatch = line.match(timeRegex) || lines[i + 1]?.match(timeRegex);
      currentDate = parseFlexibleDate(dMatch[0], tMatch ? tMatch[0] : undefined);
    }

    // Look for PhonePe / GPay / Paytm transaction markers
    const isPayLine =
      /(?:paid to|sent to|payment to|received from|money sent to|transfer to)/i.test(line) ||
      amountRegex.test(line);

    if (!isPayLine) continue;

    // Combine current line with up to 2 neighboring lines to capture amount + merchant together
    const windowText = [line, lines[i + 1] ?? '', lines[i + 2] ?? ''].join(' ');
    const amtMatch = line.match(amountRegex) || lines[i + 1]?.match(amountRegex);
    if (!amtMatch) continue;

    const amount = parseIndianAmount(amtMatch[1]);
    if (amount <= 0 || amount > 10000000) continue;

    // Avoid double-counting balance lines
    if (/\b(closing balance|opening balance|available balance|total)\b/i.test(line)) {
      continue;
    }

    const isCredit = /\b(credit|received from|cashback|refund)\b/i.test(windowText) &&
      !/\b(debit|paid to|sent to)\b/i.test(line);

    // Extract merchant name
    let rawMerchant = line;
    const paidToMatch = windowText.match(
      /(?:paid to|sent to|payment to|received from|transfer to)\s+([A-Za-z0-9 &._'-]{2,45})/i
    );
    if (paidToMatch) {
      rawMerchant = paidToMatch[1]
        .replace(/(?:₹|Rs\.?|INR|DEBIT|CREDIT|UPI|UTR|Transaction ID).*$/i, '')
        .trim();
    } else {
      rawMerchant = line
        .replace(dateRegex, '')
        .replace(timeRegex, '')
        .replace(amountRegex, '')
        .replace(/\b(DEBIT|CREDIT|SUCCESS|FAILED)\b/gi, '')
        .trim();
    }

    const merchant = cleanMerchantName(rawMerchant);
    if (!merchant || merchant.length < 2) continue;

    transactions.push({
      id: `pdf-${transactions.length}`,
      date: new Date(currentDate.getTime()),
      merchant,
      rawNarration: rawMerchant || line,
      amount,
      type: isCredit ? 'credit' : 'debit',
      category: categorizeMerchant(rawMerchant || line, amount),
    });

    // Skip next line if we consumed its amount
    if (!line.match(amountRegex) && lines[i + 1]?.match(amountRegex)) {
      i += 1;
    }
  }

  // Fallback: if line-by-line didn't catch GPay multi-column blocks, scan whole text
  if (transactions.length === 0 && joined.length > 0) {
    const blockRegex =
      /(?:Paid to|Sent to)\s+([^\n₹]{2,45})[\s\S]{0,120}?(?:₹|Rs\.?)\s*([\d,]+(?:\.\d{1,2})?)/gi;
    let match: RegExpExecArray | null;
    while ((match = blockRegex.exec(joined)) !== null) {
      const amount = parseIndianAmount(match[2]);
      if (amount > 0) {
        const merchant = cleanMerchantName(match[1]);
        transactions.push({
          id: `pdf-blk-${transactions.length}`,
          date: new Date(2026, 9, 15, 19, 0),
          merchant,
          rawNarration: match[1],
          amount,
          type: 'debit',
          category: categorizeMerchant(match[1], amount),
        });
      }
    }
  }

  return transactions;
}

export async function parsePdfFile(file: File, password?: string): Promise<UpiTransaction[]> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

  const buffer = await file.arrayBuffer();
  const data = new Uint8Array(buffer);

  const loadingTask = pdfjs.getDocument({
    data,
    password: password || undefined,
  });

  let pdf;
  try {
    pdf = await loadingTask.promise;
  } catch (err: unknown) {
    const e = err as { name?: string; code?: number; message?: string };
    if (e?.name === 'PasswordException' || e?.code === 1 || e?.code === 2) {
      const reason =
        e?.code === pdfjs.PasswordResponses.INCORRECT_PASSWORD
          ? 'INCORRECT_PASSWORD'
          : 'NEED_PASSWORD';
      throw new PdfPasswordError(
        reason,
        reason === 'INCORRECT_PASSWORD'
          ? 'Incorrect PDF password. Please try again.'
          : 'This PDF is password-protected. Enter the password to unlock it locally.'
      );
    }
    throw new Error(e?.message || 'Failed to read PDF file.');
  }

  const allLines: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();

    // Group items by Y coordinate (rounded to 3px) to reconstruct lines accurately
    const rowMap = new Map<number, Array<{ x: number; str: string }>>();
    for (const item of textContent.items) {
      if (!('str' in item) || !item.str.trim()) continue;
      const y = Math.round((item.transform?.[5] ?? 0) / 3) * 3;
      const x = item.transform?.[4] ?? 0;
      const list = rowMap.get(y) ?? [];
      list.push({ x, str: item.str });
      rowMap.set(y, list);
    }

    const sortedYs = Array.from(rowMap.keys()).sort((a, b) => b - a);
    for (const y of sortedYs) {
      const items = rowMap.get(y)!.sort((a, b) => a.x - b.x);
      allLines.push(items.map((it) => it.str).join(' '));
    }
  }

  await pdf.cleanup();

  const transactions = extractTransactionsFromPdfLines(allLines);
  if (transactions.length === 0) {
    throw new Error(
      'No UPI transactions detected in this PDF. Try exporting a CSV or use Quick Manual Mode.'
    );
  }

  return transactions;
}
