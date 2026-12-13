'use client';

import { forwardRef } from 'react';
import { Flame, Moon, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { formatINR } from '@/lib/categorizer';
import { CardTheme, WrappedStats } from '@/lib/types';

interface WrappedCardCanvasProps {
  cardIndex: 0 | 1 | 2 | 3;
  stats: WrappedStats;
  theme: CardTheme;
  isUnlocked: boolean;
  mode?: 'preview' | 'export';
}

export const WrappedCardCanvas = forwardRef<HTMLDivElement, WrappedCardCanvasProps>(
  function WrappedCardCanvas({ cardIndex, stats, theme, isUnlocked, mode = 'preview' }, ref) {
    const isExport = mode === 'export';

    // Scale typography & padding cleanly between 360x640 preview and 1080x1920 export (3x scale)
    const s = (previewPx: number, exportPx: number) => (isExport ? `${exportPx}px` : `${previewPx}px`);

    const topMerchant = stats.topMerchants[0];
    const topCategory = stats.topCategories[0];
    const maxMerchantAmt = stats.topMerchants[0]?.amount || 1;

    return (
      <div
        ref={ref}
        style={{
          width: isExport ? '1080px' : '100%',
          height: isExport ? '1920px' : undefined,
          background: theme.bgGradient,
          color: theme.textPrimary,
          borderColor: theme.borderColor,
          padding: isExport ? '84px 72px' : '24px 20px',
        }}
        className={`relative flex flex-col justify-between overflow-hidden select-none ${
          isExport ? 'rounded-none' : 'aspect-[9/16] rounded-[28px] border shadow-2xl'
        }`}
      >
        {/* Subtle geometric contour rings */}
        <div
          aria-hidden="true"
          style={{
            borderColor: theme.borderColor,
            width: isExport ? '760px' : '260px',
            height: isExport ? '760px' : '260px',
            top: isExport ? '-180px' : '-70px',
            right: isExport ? '-180px' : '-70px',
          }}
          className="pointer-events-none absolute rounded-full border opacity-40"
        />
        <div
          aria-hidden="true"
          style={{
            borderColor: theme.borderColor,
            width: isExport ? '540px' : '180px',
            height: isExport ? '540px' : '180px',
            bottom: isExport ? '-140px' : '-50px',
            left: isExport ? '-140px' : '-50px',
          }}
          className="pointer-events-none absolute rounded-full border opacity-30"
        />

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div
            style={{
              backgroundColor: theme.pillBg,
              color: theme.pillText,
              fontSize: s(11, 28),
              padding: isExport ? '14px 28px' : '5px 11px',
            }}
            className="inline-flex items-center gap-1.5 rounded-full font-display font-semibold tracking-tight"
          >
            <Sparkles style={{ width: s(12, 28), height: s(12, 28) }} />
            <span>UPI Wrapped 2026</span>
          </div>
          <span
            style={{ color: theme.textMuted, fontSize: s(11, 26) }}
            className="font-display font-medium"
          >
            0{cardIndex + 1} / 04
          </span>
        </div>

        {/* Card Body */}
        <div className="relative z-10 flex-1 flex flex-col justify-center" style={{ gap: s(16, 44) }}>
          {cardIndex === 0 && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: s(8, 22) }}>
                <p
                  style={{ color: theme.accentColor, fontSize: s(13, 34) }}
                  className="font-display font-semibold"
                >
                  Your 2026 in Numbers
                </p>
                <h2
                  style={{ fontSize: s(42, 122), lineHeight: 0.98, letterSpacing: '-0.03em' }}
                  className="font-display font-bold break-words"
                >
                  {formatINR(stats.totalSpent)}
                </h2>
                <p style={{ color: theme.textMuted, fontSize: s(13, 34), lineHeight: 1.45 }}>
                  sent across{' '}
                  <strong style={{ color: theme.textPrimary }}>{stats.totalTransactions}</strong> UPI
                  taps this year.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: s(10, 28),
                }}
              >
                <div
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderColor,
                    padding: s(14, 38),
                    borderRadius: s(18, 42),
                  }}
                  className="border backdrop-blur-md"
                >
                  <p style={{ color: theme.textMuted, fontSize: s(11, 26) }}>Avg. Tap</p>
                  <p
                    style={{ fontSize: s(20, 56), marginTop: s(4, 10) }}
                    className="font-display font-bold"
                  >
                    {formatINR(stats.averageTransaction)}
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderColor,
                    padding: s(14, 38),
                    borderRadius: s(18, 42),
                  }}
                  className="border backdrop-blur-md"
                >
                  <p style={{ color: theme.textMuted, fontSize: s(11, 26) }}>Peak Month</p>
                  <p
                    style={{ fontSize: s(20, 52), marginTop: s(4, 10) }}
                    className="font-display font-bold truncate"
                  >
                    {stats.busiestMonth.month.slice(0, 3)}
                  </p>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: theme.surfaceBg,
                  borderColor: theme.borderColor,
                  padding: s(14, 40),
                  borderRadius: s(18, 42),
                }}
                className="border backdrop-blur-md flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p style={{ color: theme.textMuted, fontSize: s(11, 26) }}>
                    Biggest Single Payment
                  </p>
                  <p
                    style={{ fontSize: s(15, 42), marginTop: s(2, 8) }}
                    className="font-display font-semibold truncate"
                  >
                    {stats.biggestPayment.merchant}
                  </p>
                </div>
                <p
                  style={{ color: theme.accentColor, fontSize: s(18, 50) }}
                  className="font-display font-bold shrink-0"
                >
                  {formatINR(stats.biggestPayment.amount)}
                </p>
              </div>
            </>
          )}

          {cardIndex === 1 && (
            <>
              <div>
                <p
                  style={{ color: theme.accentColor, fontSize: s(13, 34) }}
                  className="font-display font-semibold"
                >
                  Your Top 5 Obsessions
                </p>
                <h2
                  style={{ fontSize: s(26, 72), lineHeight: 1.08, marginTop: s(4, 12) }}
                  className="font-display font-bold"
                >
                  Where your PIN worked overtime
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: s(9, 24) }}>
                {stats.topMerchants.slice(0, 5).map((m, i) => {
                  const pct = Math.max(12, Math.round((m.amount / maxMerchantAmt) * 100));
                  return (
                    <div
                      key={`${m.name}-${i}`}
                      style={{
                        backgroundColor: theme.surfaceBg,
                        borderColor: theme.borderColor,
                        padding: isExport ? '24px 32px' : '10px 12px',
                        borderRadius: s(14, 34),
                      }}
                      className="border"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            style={{
                              color: theme.accentColor,
                              fontSize: s(13, 34),
                            }}
                            className="font-display font-bold shrink-0"
                          >
                            #{i + 1}
                          </span>
                          <span
                            style={{ fontSize: s(13, 36) }}
                            className="font-display font-semibold truncate"
                          >
                            {m.name}
                          </span>
                        </div>
                        <span
                          style={{ fontSize: s(13, 34) }}
                          className="font-display font-bold shrink-0"
                        >
                          {formatINR(m.amount)}
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: s(6, 16),
                          height: s(5, 12),
                          backgroundColor: 'rgba(255,255,255,0.08)',
                        }}
                        className="w-full overflow-hidden rounded-full"
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            backgroundColor: i === 0 ? theme.accentColor : theme.secondaryAccent,
                          }}
                          className="h-full rounded-full"
                        />
                      </div>
                      <p
                        style={{
                          color: theme.textMuted,
                          fontSize: s(10, 24),
                          marginTop: s(4, 10),
                        }}
                      >
                        {m.count} taps • {m.category}
                      </p>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {cardIndex === 2 && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: s(8, 22) }}>
                <div
                  style={{
                    backgroundColor: theme.pillBg,
                    color: theme.pillText,
                    fontSize: s(11, 28),
                    padding: isExport ? '12px 26px' : '4px 10px',
                  }}
                  className="inline-flex w-fit items-center gap-1.5 rounded-full font-display font-semibold"
                >
                  <Zap style={{ width: s(12, 28), height: s(12, 28) }} />
                  <span>{stats.persona.badge}</span>
                </div>

                <h2
                  style={{ fontSize: s(28, 78), lineHeight: 1.05, letterSpacing: '-0.02em' }}
                  className="font-display font-bold"
                >
                  {stats.persona.title}
                </h2>
                <p style={{ color: theme.textMuted, fontSize: s(13, 34), lineHeight: 1.45 }}>
                  {stats.persona.subtitle}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: s(10, 26) }}>
                <div
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderColor,
                    padding: s(14, 38),
                    borderRadius: s(18, 42),
                  }}
                  className="border flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Flame
                      style={{ color: theme.accentColor, width: s(18, 46), height: s(18, 46) }}
                      className="shrink-0"
                    />
                    <div className="min-w-0">
                      <p style={{ color: theme.textMuted, fontSize: s(11, 26) }}>Busiest Month</p>
                      <p style={{ fontSize: s(17, 46) }} className="font-display font-bold truncate">
                        {stats.busiestMonth.month}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p style={{ color: theme.accentColor, fontSize: s(15, 42) }} className="font-display font-bold">
                      {formatINR(stats.busiestMonth.amount)}
                    </p>
                    <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>
                      {stats.busiestMonth.count} txns
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: s(10, 26),
                  }}
                >
                  <div
                    style={{
                      backgroundColor: theme.surfaceBg,
                      borderColor: theme.borderColor,
                      padding: s(14, 36),
                      borderRadius: s(18, 42),
                    }}
                    className="border"
                  >
                    <div className="flex items-center gap-1.5">
                      <Moon
                        style={{
                          color: theme.secondaryAccent,
                          width: s(14, 34),
                          height: s(14, 34),
                        }}
                      />
                      <span style={{ color: theme.textMuted, fontSize: s(11, 26) }}>
                        11 PM – 4 AM
                      </span>
                    </div>
                    <p
                      style={{ fontSize: s(22, 62), marginTop: s(6, 16) }}
                      className="font-display font-bold"
                    >
                      {stats.lateNightCount}
                    </p>
                    <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>
                      late-night orders
                    </p>
                  </div>

                  <div
                    style={{
                      backgroundColor: theme.surfaceBg,
                      borderColor: theme.borderColor,
                      padding: s(14, 36),
                      borderRadius: s(18, 42),
                    }}
                    className="border"
                  >
                    <div className="flex items-center gap-1.5">
                      <TrendingUp
                        style={{ color: theme.accentColor, width: s(14, 34), height: s(14, 34) }}
                      />
                      <span style={{ color: theme.textMuted, fontSize: s(11, 26) }}>
                        Weekend Share
                      </span>
                    </div>
                    <p
                      style={{ fontSize: s(22, 62), marginTop: s(6, 16) }}
                      className="font-display font-bold"
                    >
                      {stats.weekendSpendShare}%
                    </p>
                    <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>Sat–Sun spend</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {cardIndex === 3 && (
            <>
              <div>
                <p
                  style={{ color: theme.accentColor, fontSize: s(12, 32) }}
                  className="font-display font-semibold"
                >
                  2026 Summary Card
                </p>
                <h2
                  style={{ fontSize: s(24, 68), lineHeight: 1.06, marginTop: s(4, 10) }}
                  className="font-display font-bold"
                >
                  {stats.persona.title}
                </h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: s(9, 24),
                }}
              >
                <div
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderColor,
                    padding: s(12, 32),
                    borderRadius: s(16, 36),
                    gridColumn: 'span 2',
                  }}
                  className="border flex items-center justify-between"
                >
                  <div>
                    <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>Total 2026 Spend</p>
                    <p style={{ fontSize: s(26, 74) }} className="font-display font-bold">
                      {formatINR(stats.totalSpent)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>UPI Taps</p>
                    <p
                      style={{ color: theme.accentColor, fontSize: s(22, 60) }}
                      className="font-display font-bold"
                    >
                      {stats.totalTransactions}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderColor,
                    padding: s(12, 32),
                    borderRadius: s(16, 36),
                  }}
                  className="border"
                >
                  <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>#1 Merchant</p>
                  <p
                    style={{ fontSize: s(15, 40), marginTop: s(4, 10) }}
                    className="font-display font-bold truncate"
                  >
                    {topMerchant?.name || 'Swiggy'}
                  </p>
                  <p style={{ color: theme.accentColor, fontSize: s(11, 28) }}>
                    {topMerchant ? formatINR(topMerchant.amount) : '—'}
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderColor,
                    padding: s(12, 32),
                    borderRadius: s(16, 36),
                  }}
                  className="border"
                >
                  <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>Busiest Month</p>
                  <p
                    style={{ fontSize: s(15, 40), marginTop: s(4, 10) }}
                    className="font-display font-bold truncate"
                  >
                    {stats.busiestMonth.month}
                  </p>
                  <p style={{ color: theme.secondaryAccent, fontSize: s(11, 28) }}>
                    {stats.lateNightCount} late-night
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.borderColor,
                    padding: s(12, 32),
                    borderRadius: s(16, 36),
                    gridColumn: 'span 2',
                  }}
                  className="border"
                >
                  <p style={{ color: theme.textMuted, fontSize: s(10, 24) }}>Top Category</p>
                  <div className="flex items-center justify-between gap-2" style={{ marginTop: s(3, 8) }}>
                    <p style={{ fontSize: s(14, 38) }} className="font-display font-bold truncate">
                      {topCategory?.name || 'Food Delivery'}
                    </p>
                    <span
                      style={{ color: theme.accentColor, fontSize: s(14, 38) }}
                      className="font-display font-bold shrink-0"
                    >
                      {topCategory?.percentage ?? 40}%
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer / Watermark */}
        <div className="relative z-10 flex items-center justify-between pt-2">
          <span
            style={{ color: theme.textMuted, fontSize: s(10, 25) }}
            className="font-medium tracking-tight"
          >
            {isUnlocked ? 'UPI WRAPPED • 2026' : 'made with upiwrapped2026.vercel.app'}
          </span>
          <span
            style={{
              backgroundColor: theme.accentColor,
              width: s(8, 20),
              height: s(8, 20),
            }}
            className="rounded-full"
          />
        </div>
      </div>
    );
  }
);
