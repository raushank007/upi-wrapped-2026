'use client';

import { useRef, useState } from 'react';
import {
  FileUp,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import { AdBanner } from '@/components/AdBanner';
import { ExportGuide } from '@/components/ExportGuide';
import { ManualModeForm } from '@/components/ManualModeForm';
import { PasswordModal } from '@/components/PasswordModal';
import { WrappedCarousel } from '@/components/WrappedCarousel';
import { buildStatsFromManual, computeWrappedStats } from '@/lib/categorizer';
import { parseCsvFile, parsePdfFile, PdfPasswordError } from '@/lib/parsers';
import { getSampleWrappedStats } from '@/lib/sampleData';
import { ManualInputData, WrappedStats } from '@/lib/types';

export default function HomePage() {
  const [inputTab, setInputTab] = useState<'upload' | 'manual'>('upload');
  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pendingPdf, setPendingPdf] = useState<{ file: File; error?: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const processFile = async (file: File, password?: string) => {
    setErrorMsg(null);
    setIsParsing(true);
    try {
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.csv')) {
        const txns = await parseCsvFile(file);
        setStats(computeWrappedStats(txns, file.name));
        setPendingPdf(null);
      } else if (lower.endsWith('.pdf')) {
        const txns = await parsePdfFile(file, password);
        setStats(computeWrappedStats(txns, file.name));
        setPendingPdf(null);
      } else {
        setErrorMsg('Please upload a .csv or .pdf statement from PhonePe, Paytm, or Google Pay.');
      }
    } catch (err) {
      if (err instanceof PdfPasswordError) {
        setPendingPdf({
          file,
          error: err.reason === 'INCORRECT_PASSWORD' ? err.message : undefined,
        });
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'Could not parse this file.');
      }
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  const handleSampleData = () => {
    setErrorMsg(null);
    setStats(getSampleWrappedStats());
  };

  const handleManualGenerate = (data: ManualInputData) => {
    setErrorMsg(null);
    setStats(buildStatsFromManual(data));
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pb-16 pt-5 sm:px-6 sm:pt-8">
      {/* Top Bar & Privacy Badge */}
      <header className="mb-6 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5E5B] to-[#FF9B54] font-display text-base font-bold text-[#141416]">
              ₹
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[#F5F5F2]">
              UPI Wrapped 2026
            </span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#2CE5B5]/15 px-3 py-1 text-[11px] font-semibold text-[#2CE5B5]">
            <Sparkles className="h-3 w-3" />
            100% Free
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#2CE5B5]/25 bg-[#2CE5B5]/[0.07] px-3 py-2 text-xs text-[#C7F9EB]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#2CE5B5]" />
          <span className="leading-snug">
            100% Offline in Your Browser — Your Financial Data Never Leaves Your Device.
          </span>
        </div>
      </header>

      {stats ? (
        <WrappedCarousel
          stats={stats}
          onReset={() => {
            setStats(null);
            setErrorMsg(null);
          }}
        />
      ) : (
        <div className="space-y-6">
          {/* Editorial Hero */}
          <section className="space-y-3 pt-1">
            <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F5F2] sm:text-5xl">
              Your 2026 UPI story, wrapped.
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-[#9A9AA3] sm:text-base">
              Turn your PhonePe, Paytm, or Google Pay statement into 4 shareable 9:16 story cards—all themes and HD PNG exports free.
            </p>
          </section>

          {/* Upload vs Quick Manual Mode Card */}
          <section className="rounded-3xl border border-[#2A2A32] bg-[#1C1C20] p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#141416] p-1">
              <button
                type="button"
                onClick={() => setInputTab('upload')}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition ${
                  inputTab === 'upload'
                    ? 'bg-[#2A2A32] text-[#F5F5F2]'
                    : 'text-[#9A9AA3] hover:text-[#F5F5F2]'
                }`}
              >
                <Upload className="h-3.5 w-3.5" />
                Upload Statement
              </button>
              <button
                type="button"
                onClick={() => setInputTab('manual')}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition ${
                  inputTab === 'manual'
                    ? 'bg-[#2A2A32] text-[#F5F5F2]'
                    : 'text-[#9A9AA3] hover:text-[#F5F5F2]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Quick Manual Mode
              </button>
            </div>

            {inputTab === 'upload' ? (
              <div className="space-y-3">
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition ${
                    isDragging
                      ? 'border-[#FF6B5B] bg-[#FF6B5B]/10'
                      : 'border-[#32323C] bg-[#141416]/70 hover:border-[#FF6B5B]/60'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.pdf,text/csv,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B5B]/15 text-[#FF6B5B]">
                    <FileUp className="h-6 w-6" />
                  </span>
                  <p className="font-display text-sm font-semibold text-[#F5F5F2]">
                    {isParsing ? 'Parsing locally in your browser...' : 'Drop PhonePe / Paytm / GPay file'}
                  </p>
                  <p className="mt-1 text-xs text-[#9A9AA3]">
                    Supports CSV &amp; PDF (including password-protected PDFs)
                  </p>
                </div>

                {/* 1-Click Sample Data CTA */}
                <button
                  type="button"
                  onClick={handleSampleData}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5E5B] to-[#FF9B54] px-4 py-3.5 font-display text-sm font-bold text-[#141416] transition hover:brightness-105 active:scale-[0.99]"
                >
                  <Sparkles className="h-4 w-4" />
                  Try Sample 2026 Data
                </button>
              </div>
            ) : (
              <ManualModeForm onGenerate={handleManualGenerate} />
            )}

            {errorMsg && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-300">
                {errorMsg}
              </p>
            )}
          </section>

          {/* Collapsible 20-Second Export Guide */}
          <ExportGuide />

          {/* Ad Banner Slot */}
          <AdBanner />

          <p className="px-2 text-center text-[11px] leading-relaxed text-[#8E8E98]">
            Independent fan project. Not affiliated with, endorsed by, or sponsored by NPCI, PhonePe, Paytm, Google Pay, or Spotify.
            All names belong to their respective owners.
          </p>
        </div>
      )}

      {/* Password Modal for encrypted PDFs */}
      {pendingPdf && (
        <PasswordModal
          fileName={pendingPdf.file.name}
          errorMessage={pendingPdf.error}
          onSubmit={(pwd) => void processFile(pendingPdf.file, pwd)}
          onClose={() => setPendingPdf(null)}
        />
      )}
    </main>
  );
}
