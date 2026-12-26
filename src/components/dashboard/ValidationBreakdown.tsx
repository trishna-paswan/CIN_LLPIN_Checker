import type { ValidationSummary } from "@/types/result";

interface ValidationBreakdownProps {
  summary: ValidationSummary;
  onFilterDuplicates: () => void;
  onFilterWarnings: () => void;
}

export function ValidationBreakdown({
  summary,
  onFilterDuplicates,
  onFilterWarnings,
}: ValidationBreakdownProps) {
  const validPct =
    summary.total > 0 ? Math.round((summary.valid / summary.total) * 100) : 0;

  return (
    <div className="mt-3 flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-xs text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[#64748B]">Format pass rate</span>
          <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
            {validPct}%
          </span>
        </div>

        <span className="hidden h-3.5 w-px bg-[#E2E8F0] sm:inline-block" />

        <button
          type="button"
          onClick={onFilterDuplicates}
          className="inline-flex items-center gap-1.5 hover:text-[#0B1F3A] focus:outline-none"
        >
          <span className="text-[#64748B]">Duplicates:</span>
          <span
            className={`font-mono font-semibold tabular-nums ${
              summary.duplicateOccurrences > 0
                ? "text-[#B45309]"
                : "text-[#0B1F3A]"
            }`}
          >
            {summary.duplicateOccurrences.toLocaleString("en-IN")}
          </span>
        </button>

        <button
          type="button"
          onClick={onFilterWarnings}
          className="inline-flex items-center gap-1.5 hover:text-[#0B1F3A] focus:outline-none"
        >
          <span className="text-[#64748B]">Warnings / Legacy:</span>
          <span
            className={`font-mono font-semibold tabular-nums ${
              summary.warningCount > 0 ? "text-[#B45309]" : "text-[#0B1F3A]"
            }`}
          >
            {summary.warningCount.toLocaleString("en-IN")}
          </span>
        </button>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-[#64748B] tabular-nums">
        <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#334155]">
          {summary.strategyUsed}
        </span>
        <span>Processed in {summary.processingTimeMs.toFixed(1)} ms</span>
      </div>
    </div>
  );
}
