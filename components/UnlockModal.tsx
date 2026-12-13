'use client';

import { Check, ExternalLink, Sparkles, X } from 'lucide-react';

interface UnlockModalProps {
  onClose: () => void;
  onUnlockConfirm: () => void;
}

export function UnlockModal({ onClose, onUnlockConfirm }: UnlockModalProps) {
  const razorpayUrl = process.env.NEXT_PUBLIC_RAZORPAY_PAYMENT_LINK || '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#2A2A32] bg-[#1C1C20] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5E5B] to-[#FF9B54] text-[#141416]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 id="unlock-modal-title" className="font-display text-lg font-bold text-[#F5F5F2]">
                Unlock Pro Wrapped (₹49)
              </h3>
              <p className="text-xs text-[#9A9AA3]">One-time pass • Saved on this device</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close unlock modal"
            className="rounded-lg p-1.5 text-[#9A9AA3] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-5 space-y-2.5 text-sm text-[#D4D4DC]">
          {[
            'Remove bottom watermark from all 1080×1920 PNG exports',
            'Unlock all 4 editorial themes (Neon Contour, Midnight Glass, Mint Silk)',
            'Unlimited re-exports for PhonePe, Paytm, and Google Pay',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2CE5B5]/15 text-[#2CE5B5]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 space-y-2.5">
          {razorpayUrl ? (
            <a
              href={razorpayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5E5B] to-[#FF9B54] px-4 py-3 font-display text-sm font-bold text-[#141416] transition hover:brightness-105"
            >
              Pay ₹49 via Razorpay
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <div className="rounded-xl border border-dashed border-[#383844] bg-[#141416] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#9A9AA3]">
              Set <code className="text-[#F5F5F2]">NEXT_PUBLIC_RAZORPAY_PAYMENT_LINK</code> in your environment to route live ₹49 UPI payments.
            </div>
          )}

          <button
            type="button"
            onClick={onUnlockConfirm}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#2A2A32] bg-white/5 px-4 py-2.5 font-display text-xs font-semibold text-[#F5F5F2] transition hover:bg-white/10"
          >
            {razorpayUrl ? "I've Paid ₹49 — Unlock Now" : 'Activate Local Pro Pass'}
          </button>
        </div>
      </div>
    </div>
  );
}
