import {
  CategoryName,
  CategoryStat,
  ManualInputData,
  MerchantStat,
  SpendPersona,
  UpiTransaction,
  WrappedStats,
} from './types';

export const ALL_CATEGORIES: CategoryName[] = [
  'Food Delivery (Swiggy/Zomato)',
  'Chai, Snacks & Street Food',
  'Quick Commerce & Groceries',
  'Cab & Travel',
  'Shopping',
  'Bills & Recharges',
  'Friends & Transfers',
];

const CATEGORY_RULES: Array<{ category: CategoryName; keywords: string[] }> = [
  {
    category: 'Food Delivery (Swiggy/Zomato)',
    keywords: [
      'swiggy',
      'zomato',
      'eatsure',
      'dominos',
      'pizza hut',
      'kfc',
      'mcdonald',
      'burger king',
      'faasos',
      'behrouz',
      'oven story',
      'box8',
      'freshmenu',
      'magicpin',
    ],
  },
  {
    category: 'Quick Commerce & Groceries',
    keywords: [
      'blinkit',
      'zepto',
      'instamart',
      'bigbasket',
      'bbdaily',
      'dunzo',
      'jiomart',
      'dmart',
      'more supermarket',
      'reliance smart',
      'country delight',
      'milkbasket',
      'kirana',
      'supermarket',
      'grocery',
      'grofers',
    ],
  },
  {
    category: 'Chai, Snacks & Street Food',
    keywords: [
      'chai',
      'tea',
      'coffee',
      'starbucks',
      'third wave',
      'blue tokai',
      'cafe',
      'bakery',
      'snacks',
      'samosa',
      'chaat',
      'pani puri',
      'vada pav',
      'dosa',
      'idli',
      'biryani',
      'sweet',
      'haldiram',
      'bikanervala',
      'juice',
      'lassi',
      'tapri',
      'canteen',
      'restaurant',
      'dhaba',
      'hotel',
    ],
  },
  {
    category: 'Cab & Travel',
    keywords: [
      'uber',
      'ola',
      'rapido',
      'namma yatri',
      'blusmart',
      'irctc',
      'indigo',
      'air india',
      'vistara',
      'akasa',
      'makemytrip',
      'goibibo',
      'redbus',
      'metro',
      'bmrc',
      'dmrc',
      'fastag',
      'petrol',
      'indian oil',
      'hpcl',
      'bpcl',
      'shell',
      'parking',
      'cab',
      'auto',
    ],
  },
  {
    category: 'Shopping',
    keywords: [
      'amazon',
      'flipkart',
      'myntra',
      'ajio',
      'nykaa',
      'meesho',
      'zara',
      'h&m',
      'uniqlo',
      'decathlon',
      'croma',
      'reliance digital',
      'apple',
      'westside',
      'zudio',
      'trends',
      'lenskart',
      'urbanic',
      'tata cliq',
    ],
  },
  {
    category: 'Bills & Recharges',
    keywords: [
      'airtel',
      'jio',
      'vi ',
      'vodafone',
      'bsnl',
      'act fibernet',
      'broadband',
      'electricity',
      'bescom',
      'tata power',
      'adani',
      'mseb',
      'water bill',
      'gas',
      'indane',
      'bharatgas',
      'hp gas',
      'netflix',
      'spotify',
      'youtube',
      'hotstar',
      'prime',
      'recharge',
      'dth',
      'tata play',
      'cred',
      'rent',
      'insurance',
      'lic',
    ],
  },
];

export function cleanMerchantName(raw: string): string {
  if (!raw) return 'UPI Merchant';
  let cleaned = raw
    .replace(/^(paid to|sent to|payment to|transfer to|received from|upi[-\/\s]*)/i, '')
    .replace(/@[a-z0-9._-]+/gi, '')
    .replace(/\b(upi|imps|neft|txn|ref|utr|rrn)\b[:\s-]*/gi, ' ')
    .replace(/\b\d{6,}\b/g, '')
    .replace(/[|_*]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (cleaned.length < 2) {
    cleaned = raw.trim().slice(0, 28) || 'UPI Merchant';
  }

  return cleaned
    .split(' ')
    .slice(0, 4)
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ''))
    .join(' ');
}

export function categorizeMerchant(rawText: string, amount?: number): CategoryName {
  const lower = rawText.toLowerCase();

  for (const rule of CATEGORY_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.category;
    }
  }

  // Small frequent round-ish ticket sizes often indicate street food / chai
  if (amount !== undefined && amount > 0 && amount <= 120) {
    if (/store|mart|corner|point|stall|shop/i.test(lower)) {
      return 'Chai, Snacks & Street Food';
    }
  }

  return 'Friends & Transfers';
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function derivePersona(
  topCategory: CategoryName | undefined,
  lateNightCount: number,
  totalTransactions: number,
  weekendSpendShare: number
): SpendPersona {
  if (lateNightCount >= 12 || (topCategory === 'Food Delivery (Swiggy/Zomato)' && lateNightCount >= 4)) {
    return {
      title: 'Midnight Biryani Connoisseur',
      subtitle: 'Your kitchen lights stay off while delivery riders know your gate code.',
      badge: 'After-Hours Foodie',
      peakWindow: '11 PM – 2 AM',
    };
  }

  switch (topCategory) {
    case 'Chai, Snacks & Street Food':
      return {
        title: 'Chai-Tapri Regular',
        subtitle: 'Tiny ₹20–₹80 taps that kept the whole year running on caffeine and crunch.',
        badge: 'Street-Side Legend',
        peakWindow: '4 PM – 7 PM',
      };
    case 'Quick Commerce & Groceries':
      return {
        title: '10-Minute Delivery Loyalist',
        subtitle: 'Why walk to the kirana when ice cream and coriander arrive before the kettle boils?',
        badge: 'Instant Cart Pro',
        peakWindow: '6 PM – 9 PM',
      };
    case 'Cab & Travel':
      return {
        title: 'Metro & Cab Hopper',
        subtitle: 'Always en route—from morning autos to last-minute airport dashes.',
        badge: 'Always Moving',
        peakWindow: '9 AM – 11 AM',
      };
    case 'Shopping':
      return {
        title: 'Checkout-in-Two-Taps Icon',
        subtitle: 'Sale notifications never stood a chance against your UPI PIN muscle memory.',
        badge: 'Cart Closer',
        peakWindow: weekendSpendShare > 45 ? 'Weekends' : '8 PM – 11 PM',
      };
    case 'Bills & Recharges':
      return {
        title: 'Quietly Sorting Life',
        subtitle: 'Zero late fees, all subscriptions active, and the family Wi-Fi hero.',
        badge: 'Utility MVP',
        peakWindow: '1st – 5th of Month',
      };
    case 'Food Delivery (Swiggy/Zomato)':
      return {
        title: 'Zero-Dishes Strategist',
        subtitle: 'You treated your dining table like a curated food court all 2026.',
        badge: 'Flavor Explorer',
        peakWindow: '8 PM – 11 PM',
      };
    default:
      return {
        title: totalTransactions > 180 ? 'Group-Trip Treasurer' : 'Chill UPI Minimalist',
        subtitle: 'Splitting bills, settling chai tabs, and keeping the group chat debt-free.',
        badge: 'Squad Banker',
        peakWindow: 'Evenings & Weekends',
      };
  }
}

export function computeWrappedStats(
  transactions: UpiTransaction[],
  sourceLabel = 'UPI Statement'
): WrappedStats {
  const debits = transactions.filter((t) => t.type === 'debit' && t.amount > 0);
  const credits = transactions.filter((t) => t.type === 'credit' && t.amount > 0);

  const totalSpent = debits.reduce((sum, t) => sum + t.amount, 0);
  const totalReceived = credits.reduce((sum, t) => sum + t.amount, 0);
  const totalTransactions = debits.length;
  const averageTransaction = totalTransactions > 0 ? Math.round(totalSpent / totalTransactions) : 0;

  // Merchants aggregation
  const merchantMap = new Map<string, MerchantStat>();
  for (const t of debits) {
    const key = t.merchant.toLowerCase();
    const existing = merchantMap.get(key);
    if (existing) {
      existing.amount += t.amount;
      existing.count += 1;
    } else {
      merchantMap.set(key, {
        name: t.merchant,
        amount: t.amount,
        count: 1,
        category: t.category,
      });
    }
  }
  const topMerchants = Array.from(merchantMap.values())
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  // Categories aggregation
  const categoryMap = new Map<CategoryName, { amount: number; count: number }>();
  for (const t of debits) {
    const existing = categoryMap.get(t.category);
    if (existing) {
      existing.amount += t.amount;
      existing.count += 1;
    } else {
      categoryMap.set(t.category, { amount: t.amount, count: 1 });
    }
  }
  const topCategories: CategoryStat[] = Array.from(categoryMap.entries())
    .map(([name, val]) => ({
      name,
      amount: val.amount,
      count: val.count,
      percentage: totalSpent > 0 ? Math.round((val.amount / totalSpent) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  // Monthly aggregation
  const monthMap = new Map<number, { amount: number; count: number }>();
  let lateNightCount = 0;
  let weekendSpend = 0;

  let biggestPayment = {
    amount: 0,
    merchant: '—',
    dateLabel: '2026',
  };

  for (const t of debits) {
    const d = t.date instanceof Date && !isNaN(t.date.getTime()) ? t.date : new Date(2026, 9, 15, 19, 0);
    const m = d.getMonth();
    const prev = monthMap.get(m) ?? { amount: 0, count: 0 };
    monthMap.set(m, { amount: prev.amount + t.amount, count: prev.count + 1 });

    const hr = d.getHours();
    if (hr >= 23 || hr < 4) {
      lateNightCount += 1;
    }

    const day = d.getDay();
    if (day === 0 || day === 6) {
      weekendSpend += t.amount;
    }

    if (t.amount > biggestPayment.amount) {
      biggestPayment = {
        amount: t.amount,
        merchant: t.merchant,
        dateLabel: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      };
    }
  }

  let busiestMonthIdx = 9; // October fallback
  let busiestVal = { amount: 0, count: 0 };
  for (const [mIdx, val] of Array.from(monthMap.entries())) {
    if (val.amount > busiestVal.amount) {
      busiestVal = val;
      busiestMonthIdx = mIdx;
    }
  }

  const weekendSpendShare = totalSpent > 0 ? Math.round((weekendSpend / totalSpent) * 100) : 0;
  const persona = derivePersona(
    topCategories[0]?.name,
    lateNightCount,
    totalTransactions,
    weekendSpendShare
  );

  return {
    totalSpent: Math.round(totalSpent),
    totalReceived: Math.round(totalReceived),
    totalTransactions,
    averageTransaction,
    topMerchants,
    topCategories,
    busiestMonth: {
      month: MONTH_NAMES[busiestMonthIdx] ?? 'October',
      amount: Math.round(busiestVal.amount),
      count: busiestVal.count,
    },
    lateNightCount,
    weekendSpendShare,
    biggestPayment: {
      ...biggestPayment,
      amount: Math.round(biggestPayment.amount),
    },
    persona,
    sourceLabel,
  };
}

export function buildStatsFromManual(input: ManualInputData): WrappedStats {
  const totalSpent = Math.max(100, Math.round(input.totalSpent || 124500));
  const totalTransactions = Math.max(1, Math.round(input.totalTransactions || 312));
  const favMerchant = input.favoriteMerchant.trim() || 'Swiggy';
  const topCat = input.topCategory;
  const busiestMonth = input.busiestMonth || 'November';

  const secondCat: CategoryName =
    topCat === 'Food Delivery (Swiggy/Zomato)'
      ? 'Quick Commerce & Groceries'
      : 'Food Delivery (Swiggy/Zomato)';
  const thirdCat: CategoryName =
    topCat === 'Chai, Snacks & Street Food' ? 'Cab & Travel' : 'Chai, Snacks & Street Food';

  const topCategories: CategoryStat[] = [
    { name: topCat, amount: Math.round(totalSpent * 0.42), count: Math.round(totalTransactions * 0.36), percentage: 42 },
    { name: secondCat, amount: Math.round(totalSpent * 0.24), count: Math.round(totalTransactions * 0.22), percentage: 24 },
    { name: thirdCat, amount: Math.round(totalSpent * 0.16), count: Math.round(totalTransactions * 0.24), percentage: 16 },
    { name: 'Bills & Recharges', amount: Math.round(totalSpent * 0.11), count: Math.round(totalTransactions * 0.1), percentage: 11 },
    { name: 'Friends & Transfers', amount: Math.round(totalSpent * 0.07), count: Math.round(totalTransactions * 0.08), percentage: 7 },
  ];

  const topMerchants: MerchantStat[] = [
    { name: favMerchant, amount: Math.round(totalSpent * 0.22), count: Math.max(5, Math.round(totalTransactions * 0.16)), category: topCat },
    { name: 'Blinkit', amount: Math.round(totalSpent * 0.14), count: Math.max(4, Math.round(totalTransactions * 0.12)), category: 'Quick Commerce & Groceries' },
    { name: 'Chai Point', amount: Math.round(totalSpent * 0.08), count: Math.max(6, Math.round(totalTransactions * 0.18)), category: 'Chai, Snacks & Street Food' },
    { name: 'Uber India', amount: Math.round(totalSpent * 0.07), count: Math.max(3, Math.round(totalTransactions * 0.07)), category: 'Cab & Travel' },
    { name: 'Amazon Pay', amount: Math.round(totalSpent * 0.06), count: Math.max(2, Math.round(totalTransactions * 0.04)), category: 'Shopping' },
  ];

  const lateNightCount = Math.max(3, Math.round(totalTransactions * 0.09));
  const persona = derivePersona(topCat, lateNightCount, totalTransactions, 38);

  return {
    totalSpent,
    totalReceived: Math.round(totalSpent * 0.18),
    totalTransactions,
    averageTransaction: Math.round(totalSpent / totalTransactions),
    topMerchants,
    topCategories,
    busiestMonth: {
      month: busiestMonth,
      amount: Math.round(totalSpent * 0.16),
      count: Math.max(4, Math.round(totalTransactions * 0.14)),
    },
    lateNightCount,
    weekendSpendShare: 38,
    biggestPayment: {
      amount: Math.round(totalSpent * 0.11),
      merchant: favMerchant,
      dateLabel: `${busiestMonth.slice(0, 3)} 2026`,
    },
    persona,
    sourceLabel: 'Quick Manual Entry',
    isManual: true,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
