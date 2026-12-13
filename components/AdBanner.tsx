'use client';

import { useEffect } from 'react';
import { ADSENSE_CLIENT, ADSENSE_SLOT } from '@/lib/ads';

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
  const adsenseClient = ADSENSE_CLIENT;
  const adSlot = slot || ADSENSE_SLOT;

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

  // Ads switched off: render nothing (no setup placeholder shown to visitors).
  return null;
}
