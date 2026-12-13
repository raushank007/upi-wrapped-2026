'use client';

import { useState } from 'react';
import { Lock, X } from 'lucide-react';

interface PasswordModalProps {
  fileName: string;
  errorMessage?: string;
  onSubmit: (password: string) => void;
  onClose: () => void;
}

export function PasswordModal({
  fileName,
  errorMessage,
  onSubmit,
  onClose,
}: PasswordModalProps) {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    onSubmit(password);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-password-title"
    >
      <div className="w-full max-w-sm rounded-2xl border border-[#2A2A32] bg-[#1C1C20] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6B5B]/15 text-[#FF6B5B]">
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h3 id="pdf-password-title" className="font-display text-base font-bold text-[#F5F5F2]">
                Unlock Protected PDF
              </h3>
              <p className="text-xs text-[#9A9AA3] truncate max-w-[210px]">{fileName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close password modal"
            className="rounded-lg p-1.5 text-[#9A9AA3] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#B8B8C2]">
          Bank and UPI PDFs often use your phone number, DOB (DDMMYYYY), or PAN as the password. Decryption runs 100% locally in your browser.
        </p>

        {errorMessage && (
          <p className="mt-2.5 rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-xs text-red-300">
            {errorMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <input
            type="password"
            autoFocus
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter PDF password"
            className="w-full rounded-xl border border-[#2A2A32] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#FF6B5B]"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-[#2A2A32] py-2.5 text-xs font-medium text-[#B8B8C2] hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#FF6B5B] py-2.5 font-display text-xs font-semibold text-[#141416] hover:bg-[#FF8072]"
            >
              Unlock Locally
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
