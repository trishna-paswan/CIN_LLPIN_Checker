"use client";

import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  progress: number;
  label?: string;
}

export function LoadingState({
  progress,
  label = "Validating identifiers locally...",
}: LoadingStateProps) {
  const clamped = Math.max(5, Math.min(100, progress));

  return (
    <section
      aria-live="polite"
      className="card-surface rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-col items-center justify-center text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
        <h3 className="mt-4 text-sm font-semibold text-[#0B1F3A]">{label}</h3>
        <p className="mt-1 text-xs text-[#64748B]">
          Each identifier is parsed, checked against reference dictionaries, and audited for duplicates inside your browser.
        </p>
        <div className="mt-5 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#E2E8F0]">
          <div
            className="h-full rounded-full bg-[#1D4ED8] transition-all duration-200"
            style={{ width: `${clamped}%` }}
          />
        </div>
        <span className="mt-2 font-mono text-[11px] font-medium text-[#64748B] tabular-nums">
          {clamped}%
        </span>
      </div>
    </section>
  );
}
