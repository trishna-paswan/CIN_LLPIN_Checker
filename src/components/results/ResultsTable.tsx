"use client";

import type { ValidationResult } from "@/types/result";
import { ResultsMobileCard, ResultsTableRow } from "./ResultsTableRow";

interface ResultsTableProps {
  results: ValidationResult[];
  expandedIds: Set<string>;
  onToggleExpand: (id: string) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
}

export function ResultsTable({
  results,
  expandedIds,
  onToggleExpand,
  copiedKey,
  onCopy,
}: ResultsTableProps) {
  return (
    <>
      {/* Desktop / wide tablet table */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
              <th scope="col" className="py-3 pl-4 pr-2 w-12">
                #
              </th>
              <th scope="col" className="px-3 py-3">
                Identifier
              </th>
              <th scope="col" className="px-3 py-3">
                Status
              </th>
              <th scope="col" className="px-3 py-3">
                Entity Type
              </th>
              <th scope="col" className="px-3 py-3">
                Listing
              </th>
              <th scope="col" className="px-3 py-3">
                State
              </th>
              <th scope="col" className="px-3 py-3">
                Year
              </th>
              <th scope="col" className="px-3 py-3">
                Classification
              </th>
              <th scope="col" className="px-3 py-3">
                Error Details
              </th>
              <th scope="col" className="py-3 pl-2 pr-4 text-right w-20">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <ResultsTableRow
                key={result.id}
                result={result}
                isExpanded={expandedIds.has(result.id)}
                onToggleExpand={() => onToggleExpand(result.id)}
                copiedKey={copiedKey}
                onCopy={onCopy}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile & compact tablet stacked cards */}
      <div className="space-y-3 p-4 lg:hidden">
        {results.map((result) => (
          <ResultsMobileCard
            key={result.id}
            result={result}
            isExpanded={expandedIds.has(result.id)}
            onToggleExpand={() => onToggleExpand(result.id)}
            copiedKey={copiedKey}
            onCopy={onCopy}
          />
        ))}
      </div>
    </>
  );
}
