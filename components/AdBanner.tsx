'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  slot?: string;
  label?: string;
}

export function AdBanner({ slot, label = 'Sponsored' }: AdBannerProps) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const adSlot = slot || process.env.NEXT_PUBLIC_ADSENSE_SLOT;

  useEffect(() => {
    if (!adsenseClient || !adSlot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore adblock or duplicate push errors
    }
  }, [adsenseClient, adSlot]);

  if (adsenseClient && adSlot) {
    return (
      <aside
        aria-label="Advertisement"
        className="w-full overflow-hidden rounded-2xl border border-[#2A2A32] bg-[#1C1C20]/80 p-2 text-center"
      >
        <ins
          className="adsbygoogle block"
          style={{ display: 'block' }}
          data-ad-client={adsenseClient}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label="Advertisement space"
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-dashed border-[#2F2F38] bg-[#1C1C20]/60 px-4 py-3 text-left"
    >
      <div className="min-w-0">
        <span className="inline-block rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-[#9A9AA3]">
          {label}
        </span>
        <p className="mt-1 text-xs font-medium text-[#D4D4DC]">
          100% Free Forever — Supported by Privacy-Safe Ads
        </p>
        <p className="text-[11px] text-[#8E8E98]">
          Set <code className="text-[#D4D4DC]">NEXT_PUBLIC_ADSENSE_CLIENT</code> &amp;{' '}
          <code className="text-[#D4D4DC]">NEXT_PUBLIC_ADSENSE_SLOT</code> to serve live ads.
        </p>
      </div>
    </aside>
  );
}
