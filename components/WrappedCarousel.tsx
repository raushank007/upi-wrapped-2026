'use client';

import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { CARD_THEMES, THEME_LIST } from '@/lib/themes';
import { CardThemeId, WrappedStats } from '@/lib/types';
import { WrappedCardCanvas } from './WrappedCardCanvas';

interface WrappedCarouselProps {
  stats: WrappedStats;
  isUnlocked: boolean;
  onOpenUnlock: () => void;
  onReset: () => void;
}

const CARD_TITLES = [
  'Your 2026 in Numbers',
  'Your Top 5 Obsessions',
  'Spend Persona & Peak Habit',
  '2026 Summary Card',
];

export function WrappedCarousel({
  stats,
  isUnlocked,
  onOpenUnlock,
  onReset,
}: WrappedCarouselProps) {
  const [activeCard, setActiveCard] = useState<0 | 1 | 2 | 3>(0);
  const [themeId, setThemeId] = useState<CardThemeId>('coral-prism');
  const [exporting, setExporting] = useState<'single' | 'all' | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportRefs = useRef<Array<HTMLDivElement | null>>([null, null, null, null]);
  const activeTheme = CARD_THEMES[themeId];

  const handleSelectTheme = (id: CardThemeId) => {
    setThemeId(id);
  };

  const triggerDownload = (dataUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportCardAt = async (index: 0 | 1 | 2 | 3) => {
    const node = exportRefs.current[index];
    if (!node) return;
    const dataUrl = await toPng(node, {
      width: 1080,
      height: 1920,
      pixelRatio: 1,
      cacheBust: true,
    });
    triggerDownload(dataUrl, `upi-wrapped-2026-card-${index + 1}.png`);
  };

  const handleDownloadSingle = async () => {
    if (!activeTheme.isFree && !isUnlocked) {
      onOpenUnlock();
      return;
    }
    setExportError(null);
    setExporting('single');
    try {
      await exportCardAt(activeCard);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Failed to export PNG.');
    } finally {
      setExporting(null);
    }
  };

  const handleDownloadAll = async () => {
    if (!activeTheme.isFree && !isUnlocked) {
      onOpenUnlock();
      return;
    }
    setExportError(null);
    setExporting('all');
    try {
      for (const idx of [0, 1, 2, 3] as const) {
        await exportCardAt(idx);
      }
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Failed to export all PNGs.');
    } finally {
      setExporting(null);
    }
  };

  const prevCard = () => setActiveCard((c) => ((c + 3) % 4) as 0 | 1 | 2 | 3);
  const nextCard = () => setActiveCard((c) => ((c + 1) % 4) as 0 | 1 | 2 | 3);

  return (
    <section className="space-y-6">
      {/* Top Studio Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2A2A32] bg-[#1C1C20] px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs text-[#9A9AA3]">Loaded from</p>
          <p className="font-display text-sm font-semibold text-[#F5F5F2] truncate">
            {stats.sourceLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#2A2A32] bg-[#141416] px-3 py-2 text-xs font-medium text-[#D4D4DC] transition hover:bg-white/5"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Upload Another
        </button>
      </div>

      {/* Theme Switcher */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#9A9AA3]">Card Theme</span>
          <span className="text-xs text-[#B8B8C2]">{activeTheme.name}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {THEME_LIST.map((t) => {
            const selected = t.id === themeId;
            const locked = !t.isFree && !isUnlocked;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTheme(t.id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                  selected
                    ? 'border-[#F5F5F2] bg-[#232329]'
                    : 'border-[#2A2A32] bg-[#1C1C20] hover:border-[#3D3D48]'
                }`}
              >
                <span
                  style={{ background: t.previewSwatch }}
                  className="h-4 w-4 shrink-0 rounded-full"
                />
                <span className="min-w-0 flex-1 truncate text-xs font-medium text-[#F5F5F2]">
                  {t.name}
                </span>
                {locked && <Lock className="h-3 w-3 shrink-0 text-[#9A9AA3]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Story Progress Indicators */}
      <div className="mx-auto max-w-[360px] space-y-3">
        <div className="grid grid-cols-4 gap-1.5">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveCard(idx as 0 | 1 | 2 | 3)}
              aria-label={`View card ${idx + 1}: ${CARD_TITLES[idx]}`}
              className="group py-1"
            >
              <div
                className={`h-1.5 w-full rounded-full transition-all ${
                  activeCard === idx
                    ? 'bg-[#F5F5F2]'
                    : 'bg-white/20 group-hover:bg-white/40'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Interactive Carousel Viewport */}
        <div className="relative overflow-hidden rounded-[28px]">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeCard * 100}%)` }}
          >
            {([0, 1, 2, 3] as const).map((idx) => (
              <div key={idx} className="w-full shrink-0">
                <WrappedCardCanvas
                  cardIndex={idx}
                  stats={stats}
                  theme={activeTheme}
                  isUnlocked={isUnlocked}
                  mode="preview"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Navigation */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={prevCard}
            aria-label="Previous card"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2A2A32] bg-[#1C1C20] text-[#F5F5F2] transition hover:bg-[#2A2A32]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <p className="font-display text-xs font-medium text-[#B8B8C2] text-center truncate px-2">
            {CARD_TITLES[activeCard]}
          </p>

          <button
            type="button"
            onClick={nextCard}
            aria-label="Next card"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2A2A32] bg-[#1C1C20] text-[#F5F5F2] transition hover:bg-[#2A2A32]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Export & Monetization Actions */}
      <div className="mx-auto max-w-[360px] space-y-2.5">
        {!activeTheme.isFree && !isUnlocked && (
          <p className="rounded-xl border border-[#FF6B5B]/30 bg-[#FF6B5B]/10 px-3.5 py-2 text-center text-xs text-[#FFD1C9]">
            Previewing <strong>{activeTheme.name}</strong>. Unlock Pro (₹49) to export this theme as PNG.
          </p>
        )}

        {exportError && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-center text-xs text-red-300">
            {exportError}
          </p>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleDownloadSingle}
            disabled={exporting !== null}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#F5F5F2] px-3 py-3 font-display text-xs font-bold text-[#141416] transition hover:bg-white disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {exporting === 'single' ? 'Exporting...' : 'Download PNG'}
          </button>

          <button
            type="button"
            onClick={handleDownloadAll}
            disabled={exporting !== null}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#2A2A32] bg-[#1C1C20] px-3 py-3 font-display text-xs font-semibold text-[#F5F5F2] transition hover:bg-[#26262C] disabled:opacity-60"
          >
            <Layers className="h-4 w-4" />
            {exporting === 'all' ? 'Exporting...' : 'Download All 4'}
          </button>
        </div>

        {!isUnlocked && (
          <button
            type="button"
            onClick={onOpenUnlock}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5E5B] to-[#FF9B54] px-4 py-3 font-display text-xs font-bold text-[#141416] shadow-lg transition hover:brightness-105"
          >
            <Sparkles className="h-4 w-4" />
            Remove Watermark &amp; Unlock All 4 Themes (₹49)
          </button>
        )}
      </div>

      {/* Hidden 1080x1920 High-Res Export Targets */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[99999px] top-0 opacity-0"
      >
        {([0, 1, 2, 3] as const).map((idx) => (
          <WrappedCardCanvas
            key={idx}
            ref={(el) => {
              exportRefs.current[idx] = el;
            }}
            cardIndex={idx}
            stats={stats}
            theme={activeTheme}
            isUnlocked={isUnlocked}
            mode="export"
          />
        ))}
      </div>
    </section>
  );
}
