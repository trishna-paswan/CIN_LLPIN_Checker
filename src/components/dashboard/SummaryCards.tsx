import type { ResultFilter } from "@/hooks/useResults";
import type { ValidationSummary } from "@/types/result";
import { TotalCount } from "./TotalCount";
import { ValidationBreakdown } from "./ValidationBreakdown";

interface SummaryCardsProps {
  summary: ValidationSummary;
  activeFilter: ResultFilter;
  onSelectFilter: (filter: ResultFilter) => void;
}

export function SummaryCards({
  summary,
  activeFilter,
  onSelectFilter,
}: SummaryCardsProps) {
  const invalidAndUnknown = summary.invalid + summary.unknown;

  return (
    <section aria-label="Validation summary">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <TotalCount
          label="Total Identifiers"
          value={summary.total}
          subtext={`${summary.uniqueIdentifiers.toLocaleString("en-IN")} unique entries`}
          accent="navy"
          active={activeFilter === "ALL"}
          onClick={() => onSelectFilter("ALL")}
        />
        <TotalCount
          label="Valid Format"
          value={summary.valid}
          subtext={`${summary.cinCount.toLocaleString("en-IN")} CIN detected total`}
          accent="green"
          active={activeFilter === "VALID"}
          onClick={() => onSelectFilter("VALID")}
        />
        <TotalCount
          label="Invalid / Unknown"
          value={invalidAndUnknown}
          subtext={
            summary.unknown > 0
              ? `${summary.invalid} invalid · ${summary.unknown} unknown`
              : "Failed format or reference"
          }
          accent="red"
          active={activeFilter === "INVALID"}
          onClick={() => onSelectFilter("INVALID")}
        />
        <TotalCount
          label="LLP Entries"
          value={summary.llpinCount}
          subtext="7-character LLPIN format"
          accent="blue"
          active={activeFilter === "LLPIN"}
          onClick={() => onSelectFilter("LLPIN")}
        />
      </div>

      <ValidationBreakdown
        summary={summary}
        onFilterDuplicates={() => onSelectFilter("DUPLICATES")}
        onFilterWarnings={() => onSelectFilter("WARNINGS")}
      />
    </section>
  );
}
