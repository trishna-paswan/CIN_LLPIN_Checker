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
      {/* Hero section — one clear sentence */}
      <section className="max-w-3xl">
        <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#0B1F3A] sm:text-[36px]">
          CIN &amp; LLPIN Checker
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569] sm:text-base">
          Validate, decode, and audit bulk Indian Corporate Identification Numbers and LLP Identification Numbers instantly in your browser—built for CAs, Company Secretaries, and compliance teams.
        </p>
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
