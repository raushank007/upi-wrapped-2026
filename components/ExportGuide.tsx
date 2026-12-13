'use client';

import { useState } from 'react';
import { ChevronDown, FileSpreadsheet, FileText, Smartphone } from 'lucide-react';

type GuideTab = 'phonepe' | 'paytm' | 'gpay';

const GUIDE_DATA: Record<
  GuideTab,
  {
    label: string;
    format: string;
    steps: string[];
    tip: string;
  }
> = {
  phonepe: {
    label: 'PhonePe',
    format: 'CSV or PDF',
    steps: [
      'Open PhonePe and tap History at the bottom right.',
      'Tap Filters → Date Range and pick Jan 1 – Dec 31, 2026.',
      'Tap Download Statement (top right) and save as PDF or CSV.',
    ],
    tip: 'If PhonePe asks for a password when you open the PDF, enter it right here—everything stays offline.',
  },
  paytm: {
    label: 'Paytm',
    format: 'CSV or PDF',
    steps: [
      'Open Paytm and go to Balance & History.',
      'Tap the Statement / Download icon near Payment History.',
      'Select Custom Date (2026) and export as CSV or PDF.',
    ],
    tip: 'Paytm CSV exports give the sharpest breakdown of late-night orders and exact merchant names.',
  },
  gpay: {
    label: 'Google Pay',
    format: 'PDF via Get Statement',
    steps: [
      'Open Google Pay and scroll down to See transaction history.',
      'Tap the 3-dot menu (or Get Statement) and choose 2026.',
      'Download the generated PDF statement to your phone or laptop.',
    ],
    tip: 'Google Pay PDFs work directly—just drop the file above and we parse it locally.',
  },
};

export function ExportGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<GuideTab>('phonepe');

  const current = GUIDE_DATA[activeTab];

  return (
    <section className="rounded-2xl border border-[#2A2A32] bg-[#1C1C20]/90 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/[0.03]"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FF6B5B]/15 text-[#FF6B5B]">
            <Smartphone className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-[#F5F5F2] truncate">
              How to Export in 20 Seconds
            </p>
            <p className="text-xs text-[#9A9AA3] truncate">
              PhonePe (CSV/PDF), Paytm (CSV/PDF), Google Pay (PDF)
            </p>
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#9A9AA3] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-[#2A2A32] px-4 pb-4 pt-3 space-y-3">
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#141416] p-1">
            {(['phonepe', 'paytm', 'gpay'] as GuideTab[]).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg py-2 px-2 text-xs font-medium transition ${
                    active
                      ? 'bg-[#2A2A32] text-[#F5F5F2] shadow-sm'
                      : 'text-[#9A9AA3] hover:text-[#F5F5F2]'
                  }`}
                >
                  {GUIDE_DATA[tab].label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-[#9A9AA3]">
            <span className="inline-flex items-center gap-1.5 text-[#F5F5F2] font-medium">
              {activeTab === 'gpay' ? (
                <FileText className="h-3.5 w-3.5 text-[#FF6B5B]" />
              ) : (
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#FF6B5B]" />
              )}
              Supported: {current.format}
            </span>
          </div>

          <ol className="space-y-2">
            {current.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4DC]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-[11px] font-bold text-[#F5F5F2]">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <p className="rounded-xl bg-[#141416] px-3 py-2 text-[11px] leading-relaxed text-[#9A9AA3]">
            {current.tip}
          </p>
        </div>
      )}
    </section>
  );
}
