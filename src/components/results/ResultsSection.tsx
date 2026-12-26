"use client";

import { useState } from "react";
import { AlertCircle, Search, X } from "lucide-react";
import type { ResultFilter } from "@/hooks/useResults";
import type { ValidationResult, ValidationSummary } from "@/types/result";
import { downloadCsv } from "@/utils/csvExporter";
import { formatAllResultsForClipboard } from "@/utils/formatters";
import { CopyButton } from "../common/CopyButton";
import { ExportButton } from "../common/ExportButton";
import { EmptyResults } from "./EmptyResults";
import { ResultsTable } from "./ResultsTable";

interface ResultsSectionProps {
  allResults: ValidationResult[];
  filteredResults: ValidationResult[];
  visibleResults: ValidationResult[];
  summary: ValidationSummary;
  filter: ResultFilter;
  onFilterChange: (filter: ResultFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  expandedIds: Set<string>;
  onToggleExpand: (id: string) => void;
  onExpandAll: (ids: string[]) => void;
  onCollapseAll: () => void;
  hasMore: boolean;
  onLoadMore: () => void;
  onResetFilters: () => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  clipboardError: string | null;
}

export function ResultsSection({
  allResults,
  filteredResults,
  visibleResults,
  summary,
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  expandedIds,
  onToggleExpand,
  onExpandAll,
  onCollapseAll,
  hasMore,
  onLoadMore,
  onResetFilters,
  copiedKey,
  onCopy,
  clipboardError,
}: ResultsSectionProps) {
  const [exported, setExported] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const tabs: { key: ResultFilter; label: string; count: number }[] = [
    { key: "ALL", label: "All", count: summary.total },
    { key: "VALID", label: "Valid", count: summary.valid },
    { key: "INVALID", label: "Invalid", count: summary.invalid + summary.unknown },
    { key: "CIN", label: "CIN", count: summary.cinCount },
    { key: "LLPIN", label: "LLPIN", count: summary.llpinCount },
    { key: "DUPLICATES", label: "Duplicates", count: summary.duplicateOccurrences },
    { key: "WARNINGS", label: "Warnings", count: summary.warningCount },
  ];

  const handleExportCsv = () => {
    // Export every input occurrence including duplicates and invalid records
    const outcome = downloadCsv(allResults);
    if (outcome.ok) {
      setExportError(null);
      setExported(true);
      setTimeout(() => setExported(false), 2200);
    } else {
      setExportError(outcome.error ?? "Failed to export CSV.");
    }
  };

  return (
    <section
      aria-label="Validation results"
      className="card-surface overflow-hidden rounded-xl"
    >
      {/* Toolbar: title, search, copy, CSV export */}
      <div className="flex flex-col gap-3 border-b border-[#E2E8F0] px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-[#0B1F3A]">
            Validation Results
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B]">
            Click any row to inspect full segment decoding and error positions.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search ID, state, NIC..."
              aria-label="Filter results"
              className="h-9 w-full rounded-lg border border-[#CBD5E1] bg-white pl-8 pr-8 text-xs text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#94A3B8] hover:text-[#334155]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <CopyButton
              copied={copiedKey === "all-results"}
              onClick={() =>
                onCopy(
                  formatAllResultsForClipboard(filteredResults),
                  "all-results"
                )
              }
              label="Copy Results"
              copiedLabel="Copied All"
            />
            <ExportButton
              onClick={handleExportCsv}
              disabled={allResults.length === 0}
              exported={exported}
            />
          </div>
        </div>
      </div>

      {/* System errors (clipboard / CSV) */}
      {(exportError || clipboardError) && (
        <div
          role="alert"
          className="flex items-center gap-2 border-b border-[#FECACA] bg-[#FEF2F2] px-4 py-2 text-xs text-[#B91C1C] sm:px-6"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{exportError ?? clipboardError}</span>
        </div>
      )}

      {/* Filter tabs (wrapped on small screens so zero tabs clip) */}
      <div className="flex flex-col gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC]/60 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const isActive = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onFilterChange(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-white text-[#0B1F3A] shadow-xs ring-1 ring-[#E2E8F0]"
                    : "text-[#64748B] hover:bg-white/60 hover:text-[#0B1F3A]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                    isActive
                      ? "bg-[#EFF6FF] text-[#1E40AF]"
                      : "bg-[#E2E8F0]/60 text-[#475569]"
                  }`}
                >
                  {tab.count.toLocaleString("en-IN")}
                </span>
              </button>
            );
          })}
        </div>

        {visibleResults.length > 0 && visibleResults.length <= 50 && (
          <div className="flex items-center gap-2 text-[11px]">
            {expandedIds.size > 0 ? (
              <button
                type="button"
                onClick={onCollapseAll}
                className="font-medium text-[#475569] transition-colors hover:text-[#0B1F3A]"
              >
                Collapse all
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onExpandAll(visibleResults.map((r) => r.id))}
                className="font-medium text-[#1D4ED8] transition-colors hover:text-[#1E40AF]"
              >
                Expand all
              </button>
            )}
          </div>
        )}
      </div>

      {/* Table / mobile cards */}
      {filteredResults.length === 0 ? (
        <EmptyResults mode="filtered" onResetFilters={onResetFilters} />
      ) : (
        <>
          <ResultsTable
            results={visibleResults}
            expandedIds={expandedIds}
            onToggleExpand={onToggleExpand}
            copiedKey={copiedKey}
            onCopy={onCopy}
          />

          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/60 px-4 py-3 text-xs text-[#64748B] sm:flex-row sm:px-6">
            <span className="tabular-nums">
              Showing{" "}
              <span className="font-semibold text-[#0B1F3A]">
                {visibleResults.length.toLocaleString("en-IN")}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#0B1F3A]">
                {filteredResults.length.toLocaleString("en-IN")}
              </span>{" "}
              filtered rows
              {allResults.length !== filteredResults.length &&
                ` (${allResults.length.toLocaleString("en-IN")} total exported to CSV)`}
            </span>

            {hasMore && (
              <button
                type="button"
                onClick={onLoadMore}
                className="inline-flex min-h-[34px] items-center rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B1F3A] transition-colors hover:bg-[#F1F5F9]"
              >
                Show next {Math.min(200, filteredResults.length - visibleResults.length)} rows
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
