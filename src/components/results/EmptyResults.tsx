"use client";

import { FileSearch, Sparkles } from "lucide-react";

interface EmptyResultsProps {
  mode: "initial" | "filtered";
  onLoadSample?: () => void;
  onResetFilters?: () => void;
}

export function EmptyResults({
  mode,
  onLoadSample,
  onResetFilters,
}: EmptyResultsProps) {
  if (mode === "filtered") {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
          <FileSearch className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-[#0B1F3A]">
          No matching identifiers
        </h3>
        <p className="mt-1 max-w-sm text-xs text-[#64748B]">
          Try clearing your search query or switching back to the All filter to inspect every validated row.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 inline-flex min-h-[36px] items-center rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B1F3A] transition-colors hover:bg-[#F8FAFC]"
          >
            Reset filters
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="card-surface rounded-xl px-6 py-12 text-center sm:py-14">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D4ED8]">
        <FileSearch className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-base font-semibold text-[#0B1F3A]">
        Ready to audit your corporate identifiers
      </h2>
      <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#64748B]">
        Paste one or more CINs or LLPINs above and select{" "}
        <span className="font-semibold text-[#334155]">Validate All</span> to decode segments, inspect precise error positions, flag duplicates, and export a formula-safe CSV.
      </p>
      {onLoadSample && (
        <button
          type="button"
          onClick={onLoadSample}
          className="mt-5 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2 text-xs font-semibold text-[#1E40AF] transition-colors hover:bg-[#DBEAFE]"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Try sample batch (10 mixed entries)</span>
        </button>
      )}
    </section>
  );
}
