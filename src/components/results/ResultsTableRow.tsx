"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import type { ValidationResult } from "@/types/result";
import { CopyButton } from "../common/CopyButton";
import {
  DuplicateBadge,
  EntityTypeBadge,
  ReferenceBadge,
  StatusBadge,
} from "../common/StatusBadge";
import { ResultDetails } from "./ResultDetails";

interface ResultsTableRowProps {
  result: ValidationResult;
  isExpanded: boolean;
  onToggleExpand: () => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
}

export function ResultsTableRow({
  result,
  isExpanded,
  onToggleExpand,
  copiedKey,
  onCopy,
}: ResultsTableRowProps) {
  const cin = result.decoded?.kind === "CIN" ? result.decoded : null;
  const hardErrors = result.errors.filter((e) => e.severity === "ERROR");
  const warnings = result.errors.filter((e) => e.severity === "WARNING");

  const primaryIssueText =
    hardErrors.length > 0
      ? hardErrors[0].message
      : warnings.length > 0
        ? warnings[0].message
        : "No structural issues";

  const extraIssueCount = Math.max(0, result.errors.length - 1);

  return (
    <>
      <tr
        onClick={onToggleExpand}
        className={`cursor-pointer border-b border-[#F1F5F9] transition-colors ${
          isExpanded ? "bg-[#F8FAFC]" : "bg-white hover:bg-[#F8FAFC]/80"
        }`}
      >
        <td className="whitespace-nowrap py-3 pl-4 pr-2 font-mono text-[11px] text-[#64748B] tabular-nums">
          {result.lineNumber}
        </td>

        <td className="max-w-[230px] px-3 py-3">
          <div className="flex min-w-0 flex-col gap-1">
            <span
              className="truncate font-mono text-[12.5px] font-medium text-[#0B1F3A]"
              title={result.originalValue}
            >
              {result.originalValue}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {result.originalValue !== result.normalizedValue && (
                <span className="max-w-[200px] truncate font-mono text-[10px] text-[#64748B]">
                  → {result.normalizedValue}
                </span>
              )}
              {result.duplicate.isDuplicate && (
                <DuplicateBadge firstLine={result.duplicate.firstOccurrenceLine} />
              )}
            </div>
          </div>
        </td>

        <td className="whitespace-nowrap px-3 py-3">
          <div className="flex flex-col items-start gap-1">
            <StatusBadge formatStatus={result.formatStatus} compact />
            {result.identifierType === "CIN" && result.formatStatus === "VALID" && (
              <ReferenceBadge status={result.referenceStatus} />
            )}
          </div>
        </td>

        <td className="whitespace-nowrap px-3 py-3">
          <EntityTypeBadge type={result.identifierType} />
        </td>

        <td className="whitespace-nowrap px-3 py-3 text-xs text-[#334155]">
          {cin?.listingStatus ? cin.listingStatus.label : "—"}
        </td>

        <td className="whitespace-nowrap px-3 py-3 text-xs text-[#334155]">
          {cin?.state?.name ? (
            <span className="inline-flex items-center gap-1">
              <span>{cin.state.name}</span>
              <span className="font-mono text-[10px] text-[#64748B]">
                ({cin.state.code})
              </span>
            </span>
          ) : cin?.state?.code ? (
            <span className="font-mono text-xs text-[#B91C1C]">{cin.state.code}</span>
          ) : (
            <span className="text-[#94A3B8]">—</span>
          )}
        </td>

        <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-[#334155] tabular-nums">
          {cin?.incorporationYear ?? <span className="text-[#94A3B8]">—</span>}
        </td>

        <td className="max-w-[190px] px-3 py-3 text-xs text-[#334155]">
          {cin?.classification?.label ? (
            <div className="truncate" title={cin.classification.label}>
              {cin.classification.label}
            </div>
          ) : cin?.classification?.code ? (
            <span className="font-mono text-[#B45309]">
              {cin.classification.code}
            </span>
          ) : (
            <span className="text-[#94A3B8]">—</span>
          )}
        </td>

        <td className="max-w-[240px] px-3 py-3 text-xs">
          <div className="flex items-start gap-1.5">
            <span
              className={`truncate ${
                hardErrors.length > 0
                  ? "font-medium text-[#B91C1C]"
                  : warnings.length > 0
                    ? "text-[#B45309]"
                    : "text-[#64748B]"
              }`}
              title={primaryIssueText}
            >
              {primaryIssueText}
            </span>
            {extraIssueCount > 0 && (
              <span className="shrink-0 rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
                +{extraIssueCount}
              </span>
            )}
          </div>
        </td>

        <td className="whitespace-nowrap py-3 pl-2 pr-4 text-right">
          <div className="flex items-center justify-end gap-1">
            <CopyButton
              variant="icon"
              copied={copiedKey === `${result.id}-quick`}
              onClick={() => onCopy(result.normalizedValue, `${result.id}-quick`)}
              title="Copy normalised identifier"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleExpand();
              }}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? "Collapse details" : "Expand details"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#E2E8F0]/60 hover:text-[#0B1F3A]"
            >
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </button>
          </div>
        </td>
      </tr>

      {isExpanded && (
        <tr className="border-b border-[#E2E8F0]">
          <td colSpan={10} className="p-0">
            <ResultDetails
              result={result}
              copiedKey={copiedKey}
              onCopy={onCopy}
            />
          </td>
        </tr>
      )}
    </>
  );
}

/**
 * Mobile stacked collapsible card representation for viewports < lg
 */
export function ResultsMobileCard({
  result,
  isExpanded,
  onToggleExpand,
  copiedKey,
  onCopy,
}: ResultsTableRowProps) {
  const cin = result.decoded?.kind === "CIN" ? result.decoded : null;
  const hardErrors = result.errors.filter((e) => e.severity === "ERROR");

  return (
    <article className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
      <div
        role="button"
        tabIndex={0}
        onClick={onToggleExpand}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggleExpand();
          }
        }}
        aria-expanded={isExpanded}
        className="w-full cursor-pointer p-4 text-left transition-colors active:bg-[#F8FAFC]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[11px] text-[#64748B]">
                #{result.lineNumber}
              </span>
              <EntityTypeBadge type={result.identifierType} />
              <StatusBadge formatStatus={result.formatStatus} compact />
              {result.duplicate.isDuplicate && (
                <DuplicateBadge firstLine={result.duplicate.firstOccurrenceLine} />
              )}
            </div>
            <div className="mt-2 break-all font-mono text-[13.5px] font-semibold text-[#0B1F3A]">
              {result.originalValue}
            </div>
          </div>

          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]">
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </span>
        </div>

        {cin && (
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#F1F5F9] pt-3 text-xs">
            <div>
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                Listing
              </span>
              <div className="font-medium text-[#334155]">
                {cin.listingStatus?.label ?? "—"}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                Year
              </span>
              <div className="font-mono font-medium text-[#334155] tabular-nums">
                {cin.incorporationYear ?? "—"}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                State
              </span>
              <div className="font-medium text-[#334155]">
                {cin.state?.name ?? cin.state?.code ?? "—"}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                Classification
              </span>
              <div className="truncate font-medium text-[#334155]">
                {cin.classification?.label ?? cin.classification?.code ?? "—"}
              </div>
            </div>
          </div>
        )}

        {hardErrors.length > 0 && (
          <p className="mt-2.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1.5 text-xs font-medium text-[#B91C1C]">
            {hardErrors[0].message}
          </p>
        )}
      </div>

      {isExpanded && (
        <div className="border-t border-[#E2E8F0]">
          <ResultDetails
            result={result}
            copiedKey={copiedKey}
            onCopy={onCopy}
          />
        </div>
      )}
    </article>
  );
}
