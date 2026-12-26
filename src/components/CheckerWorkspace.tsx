"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { IdentifierInput } from "@/components/input/IdentifierInput";
import { ValidationDisclaimer } from "@/components/layout/ValidationDisclaimer";
import { EmptyResults } from "@/components/results/EmptyResults";
import { ResultsSection } from "@/components/results/ResultsSection";
import { LoadingState } from "@/components/common/LoadingState";
import { useClipboard } from "@/hooks/useClipboard";
import { useResults } from "@/hooks/useResults";
import { useValidation } from "@/hooks/useValidation";
import { SAMPLE_IDENTIFIERS } from "@/utils/constants";

export function CheckerWorkspace() {
  const [inputText, setInputText] = useState("");
  const [llpinMode, setLlpinMode] = useState<"STRICT_OBSERVED" | "LENGTH_ONLY">(
    "STRICT_OBSERVED"
  );

  const validation = useValidation();
  const resultsView = useResults(validation.results);
  const clipboard = useClipboard();

  const handleValidate = async () => {
    resultsView.resetView();
    await validation.validate(inputText, { llpinMode });
  };

  const handleClear = () => {
    setInputText("");
    validation.clearResults();
    resultsView.resetView();
  };

  const handleLoadSample = async () => {
    setInputText(SAMPLE_IDENTIFIERS);
    resultsView.resetView();
    await validation.validate(SAMPLE_IDENTIFIERS, { llpinMode });
  };

  const hasResults = validation.summary !== null && !validation.isValidating;

  return (
    <div className="space-y-8">
      {/* Hero section — one clear sentence + zero-instruction format preview */}
      <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[28px] font-bold leading-[1.16] tracking-[-0.025em] text-[#0B1F3A] sm:text-[36px]">
            CIN &amp; LLPIN Checker
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569] sm:text-base">
            Validate, decode, and audit bulk Indian Corporate Identification Numbers and LLP Identification Numbers instantly in your browser—built for CAs, Company Secretaries, and compliance teams.
          </p>
        </div>

        {/* Crisp self-explanatory CIN anatomy preview */}
        <div
          aria-label="Example CIN format anatomy"
          className="hidden rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 shadow-xs sm:inline-block"
        >
          <div className="mb-1.5 flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            <span>21-char CIN Structure</span>
            <span className="font-mono text-[#1E40AF]">LLPIN: AAA-1234</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[12px] font-semibold">
            {[
              { code: "L", label: "List", color: "text-[#0B1F3A] bg-[#F1F5F9]" },
              { code: "17110", label: "NIC", color: "text-[#1E40AF] bg-[#EFF6FF]" },
              { code: "MH", label: "State", color: "text-[#047857] bg-[#ECFDF5]" },
              { code: "1973", label: "Year", color: "text-[#0B1F3A] bg-[#F1F5F9]" },
              { code: "PLC", label: "Type", color: "text-[#1E40AF] bg-[#EFF6FF]" },
              { code: "019786", label: "ROC", color: "text-[#475569] bg-[#F8FAFC]" },
            ].map((part) => (
              <div key={part.label} className="flex flex-col items-center">
                <span className={`rounded px-1.5 py-0.5 border border-[#E2E8F0] ${part.color}`}>
                  {part.code}
                </span>
                <span className="mt-0.5 font-sans text-[9px] font-medium text-[#64748B]">
                  {part.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Input */}
      <IdentifierInput
        value={inputText}
        onChange={setInputText}
        onValidate={handleValidate}
        onClear={handleClear}
        onLoadSample={handleLoadSample}
        llpinMode={llpinMode}
        onLlpinModeChange={setLlpinMode}
        isValidating={validation.isValidating}
        inputError={validation.error}
      />

      {/* Loading State */}
      {validation.isValidating && (
        <LoadingState progress={validation.progress} />
      )}

      {/* Results Dashboard & Table */}
      {hasResults && validation.summary && (
        <div className="space-y-5">
          {validation.summary.valid === validation.summary.total &&
            validation.summary.duplicateOccurrences === 0 && (
              <div
                role="status"
                className="flex items-center gap-2.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-xs font-medium text-[#047857]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  All {validation.summary.total.toLocaleString("en-IN")}{" "}
                  {validation.summary.total === 1 ? "identifier passed" : "identifiers passed"}{" "}
                  format validation with zero duplicates detected.
                </span>
              </div>
            )}

          <SummaryCards
            summary={validation.summary}
            activeFilter={resultsView.filter}
            onSelectFilter={resultsView.setFilter}
          />

          <ResultsSection
            allResults={validation.results}
            filteredResults={resultsView.filteredResults}
            visibleResults={resultsView.visibleResults}
            summary={validation.summary}
            filter={resultsView.filter}
            onFilterChange={resultsView.setFilter}
            searchQuery={resultsView.searchQuery}
            onSearchChange={resultsView.setSearchQuery}
            expandedIds={resultsView.expandedIds}
            onToggleExpand={resultsView.toggleExpand}
            onExpandAll={resultsView.expandAll}
            onCollapseAll={resultsView.collapseAll}
            hasMore={resultsView.hasMore}
            onLoadMore={resultsView.loadMore}
            onResetFilters={resultsView.resetView}
            copiedKey={clipboard.copiedKey}
            onCopy={clipboard.copy}
            clipboardError={clipboard.errorMessage}
          />
        </div>
      )}

      {/* Helpful Initial Empty State */}
      {!hasResults && !validation.isValidating && (
        <EmptyResults mode="initial" onLoadSample={handleLoadSample} />
      )}

      {/* Disclaimer */}
      <ValidationDisclaimer />
    </div>
  );
}
