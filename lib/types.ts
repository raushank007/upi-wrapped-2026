export type CategoryName =
  | 'Chai, Snacks & Street Food'
  | 'Food Delivery (Swiggy/Zomato)'
  | 'Quick Commerce & Groceries'
  | 'Cab & Travel'
  | 'Shopping'
  | 'Bills & Recharges'
  | 'Friends & Transfers';

export interface UpiTransaction {
  id: string;
  date: Date;
  merchant: string;
  rawNarration: string;
  amount: number;
  type: 'debit' | 'credit';
  category: CategoryName;
  source?: 'phonepe' | 'paytm' | 'gpay' | 'sample' | 'manual';
}

export interface MerchantStat {
  name: string;
  amount: number;
  count: number;
  category: CategoryName;
}

export interface CategoryStat {
  name: CategoryName;
  amount: number;
  count: number;
  percentage: number;
}

export interface SpendPersona {
  title: string;
  subtitle: string;
  badge: string;
  peakWindow: string;
}

export interface WrappedStats {
  totalSpent: number;
  totalReceived: number;
  totalTransactions: number;
  averageTransaction: number;
  topMerchants: MerchantStat[];
  topCategories: CategoryStat[];
  busiestMonth: {
    month: string;
    amount: number;
    count: number;
  };
  lateNightCount: number;
  weekendSpendShare: number;
  biggestPayment: {
    amount: number;
    merchant: string;
    dateLabel: string;
  };
  persona: SpendPersona;
  sourceLabel: string;
  isManual?: boolean;
}

export type CardThemeId =
  | 'coral-prism'
  | 'neon-contour'
  | 'midnight-glass'
  | 'mint-silk';

export interface CardTheme {
  id: CardThemeId;
  name: string;
  tagline: string;
  isFree: boolean;
  bgGradient: string;
  surfaceBg: string;
  borderColor: string;
  accentColor: string;
  secondaryAccent: string;
  textPrimary: string;
  textMuted: string;
  pillBg: string;
  pillText: string;
  previewSwatch: string;
}

export interface ManualInputData {
  totalSpent: number;
  totalTransactions: number;
  topCategory: CategoryName;
  favoriteMerchant: string;
  busiestMonth: string;
}
