import { categorizeMerchant, computeWrappedStats } from './categorizer';
import { UpiTransaction, WrappedStats } from './types';

interface SeedRow {
  merchant: string;
  amount: number;
  month: number; // 0-11
  day: number;
  hour: number;
  count: number;
}

const SAMPLE_SEEDS: SeedRow[] = [
  { merchant: 'Swiggy', amount: 420, month: 10, day: 14, hour: 23, count: 18 },
  { merchant: 'Zomato', amount: 385, month: 9, day: 22, hour: 23, count: 15 },
  { merchant: 'Blinkit', amount: 340, month: 8, day: 9, hour: 19, count: 22 },
  { merchant: 'Zepto', amount: 295, month: 10, day: 3, hour: 21, count: 14 },
  { merchant: 'Chai Point', amount: 65, month: 7, day: 18, hour: 16, count: 34 },
  { merchant: 'Third Wave Coffee', amount: 260, month: 10, day: 19, hour: 17, count: 11 },
  { merchant: 'Uber India', amount: 245, month: 6, day: 12, hour: 9, count: 16 },
  { merchant: 'Rapido Bike', amount: 75, month: 8, day: 25, hour: 10, count: 19 },
  { merchant: 'Amazon Pay', amount: 1890, month: 9, day: 28, hour: 22, count: 7 },
  { merchant: 'Myntra', amount: 2450, month: 10, day: 8, hour: 20, count: 4 },
  { merchant: 'Airtel Prepaid', amount: 799, month: 5, day: 4, hour: 11, count: 6 },
  { merchant: 'BESCOM Electricity', amount: 1640, month: 4, day: 6, hour: 12, count: 6 },
  { merchant: 'Rohan Sharma', amount: 650, month: 10, day: 24, hour: 21, count: 9 },
  { merchant: 'Ananya Verma', amount: 450, month: 11, day: 1, hour: 20, count: 6 },
  { merchant: 'IRCTC Rail', amount: 1420, month: 10, day: 11, hour: 14, count: 3 },
  { merchant: 'Swiggy Instamart', amount: 520, month: 10, day: 29, hour: 23, count: 8 },
  { merchant: 'Samosa & Tapri Corner', amount: 40, month: 3, day: 15, hour: 17, count: 28 },
  { merchant: 'Apple Services', amount: 195, month: 2, day: 10, hour: 8, count: 10 },
];

export function getSampleWrappedStats(): WrappedStats {
  const transactions: UpiTransaction[] = [];
  let idx = 0;

  for (const seed of SAMPLE_SEEDS) {
    for (let i = 0; i < seed.count; i++) {
      const m = (seed.month + i) % 12;
      const d = ((seed.day + i * 3) % 27) + 1;
      const hr = i % 3 === 0 && seed.hour >= 21 ? 23 : seed.hour;
      const jitter = Math.round(seed.amount * (0.85 + ((i * 7) % 35) / 100));
      transactions.push({
        id: `sample-${idx++}`,
        date: new Date(2026, m, d, hr, (i * 13) % 60),
        merchant: seed.merchant,
        rawNarration: `Paid to ${seed.merchant}`,
        amount: jitter,
        type: 'debit',
        category: categorizeMerchant(seed.merchant, jitter),
        source: 'sample',
      });
    }
  }

  // Add one memorable biggest payment in November (Diwali / festive shopping)
  transactions.push({
    id: 'sample-peak-1',
    date: new Date(2026, 10, 2, 20, 15),
    merchant: 'Croma Electronics',
    rawNarration: 'Paid to Croma Electronics',
    amount: 14990,
    type: 'debit',
    category: 'Shopping',
    source: 'sample',
  });

  // Add a few credits so received total is realistic
  transactions.push(
    {
      id: 'sample-credit-1',
      date: new Date(2026, 10, 15, 18, 0),
      merchant: 'Rohan Sharma',
      rawNarration: 'Received from Rohan Sharma',
      amount: 3200,
      type: 'credit',
      category: 'Friends & Transfers',
      source: 'sample',
    },
    {
      id: 'sample-credit-2',
      date: new Date(2026, 9, 20, 13, 30),
      merchant: 'Priya Nair',
      rawNarration: 'Received from Priya Nair',
      amount: 1850,
      type: 'credit',
      category: 'Friends & Transfers',
      source: 'sample',
    }
  );

  return computeWrappedStats(transactions, 'Sample 2026 UPI Data');
}
