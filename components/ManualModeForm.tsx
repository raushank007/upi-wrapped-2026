'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ALL_CATEGORIES } from '@/lib/categorizer';
import { CategoryName, ManualInputData } from '@/lib/types';

interface ManualModeFormProps {
  onGenerate: (data: ManualInputData) => void;
}

const MONTHS = [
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

export function ManualModeForm({ onGenerate }: ManualModeFormProps) {
  const [totalSpent, setTotalSpent] = useState('148500');
  const [totalTransactions, setTotalTransactions] = useState('342');
  const [topCategory, setTopCategory] = useState<CategoryName>('Food Delivery (Swiggy/Zomato)');
  const [favoriteMerchant, setFavoriteMerchant] = useState('Swiggy');
  const [busiestMonth, setBusiestMonth] = useState('November');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      totalSpent: Number(totalSpent) || 148500,
      totalTransactions: Number(totalTransactions) || 342,
      topCategory,
      favoriteMerchant: favoriteMerchant.trim() || 'Swiggy',
      busiestMonth,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-[#B8B8C2]">Total 2026 Spend (₹)</span>
          <input
            type="number"
            min={100}
            required
            value={totalSpent}
            onChange={(e) => setTotalSpent(e.target.value)}
            placeholder="148500"
            className="w-full rounded-xl border border-[#2A2A32] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none transition focus:border-[#FF6B5B]"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-[#B8B8C2]">Total UPI Taps</span>
          <input
            type="number"
            min={1}
            required
            value={totalTransactions}
            onChange={(e) => setTotalTransactions(e.target.value)}
            placeholder="342"
            className="w-full rounded-xl border border-[#2A2A32] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none transition focus:border-[#FF6B5B]"
          />
        </label>
      </div>

      <label className="block space-y-1">
        <span className="text-xs font-medium text-[#B8B8C2]">Top Category</span>
        <select
          value={topCategory}
          onChange={(e) => setTopCategory(e.target.value as CategoryName)}
          className="w-full rounded-xl border border-[#2A2A32] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none transition focus:border-[#FF6B5B]"
        >
          {ALL_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-[#B8B8C2]">Favorite Merchant</span>
          <input
            type="text"
            required
            maxLength={32}
            value={favoriteMerchant}
            onChange={(e) => setFavoriteMerchant(e.target.value)}
            placeholder="Swiggy / Chai Point"
            className="w-full rounded-xl border border-[#2A2A32] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none transition focus:border-[#FF6B5B]"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-[#B8B8C2]">Busiest Month</span>
          <select
            value={busiestMonth}
            onChange={(e) => setBusiestMonth(e.target.value)}
            className="w-full rounded-xl border border-[#2A2A32] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none transition focus:border-[#FF6B5B]"
          >
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B5B] px-4 py-3 font-display text-sm font-semibold text-[#141416] transition hover:bg-[#FF8072] active:scale-[0.99]"
      >
        <Sparkles className="h-4 w-4" />
        Generate My 2026 Wrapped
      </button>
    </form>
  );
}
