"use client";

import { Info } from "lucide-react";
import type { ValidationResult } from "@/types/result";
import { formatResultForClipboard } from "@/utils/formatters";
import { CopyButton } from "../common/CopyButton";
import { ErrorList } from "./ErrorList";

interface ResultDetailsProps {
  result: ValidationResult;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
}

function segmentTone(
  result: ValidationResult,
  field: string
): "ok" | "warn" | "error" {
  const matching = result.errors.filter((e) => e.field === field);
  if (matching.some((e) => e.severity === "ERROR")) return "error";
  if (matching.some((e) => e.severity === "WARNING")) return "warn";
  return "ok";
}

const TONE_CLASSES = {
  ok: "border-[#CBD5E1] bg-white text-[#0B1F3A]",
  warn: "border-[#FCD34D] bg-[#FFFBEB] text-[#92400E]",
  error: "border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]",
} as const;

export function ResultDetails({ result, copiedKey, onCopy }: ResultDetailsProps) {
  const cin = result.decoded?.kind === "CIN" ? result.decoded : null;
  const llpin = result.decoded?.kind === "LLPIN" ? result.decoded : null;

  const canSegmentCin =
    result.identifierType === "CIN" && result.normalizedValue.length === 21;

  const cinSegments = canSegmentCin
    ? [
        {
          label: "Listing",
          pos: "1",
          value: result.normalizedValue.slice(0, 1),
          tone: segmentTone(result, "listingStatus"),
        },
        {
          label: "NIC Code",
          pos: "2–6",
          value: result.normalizedValue.slice(1, 6),
          tone: segmentTone(result, "industryCode"),
        },
        {
          label: "State/UT",
          pos: "7–8",
          value: result.normalizedValue.slice(6, 8),
          tone: segmentTone(result, "stateCode"),
        },
        {
          label: "Year",
          pos: "9–12",
          value: result.normalizedValue.slice(8, 12),
          tone: segmentTone(result, "incorporationYear"),
        },
        {
          label: "Class",
          pos: "13–15",
          value: result.normalizedValue.slice(12, 15),
          tone: segmentTone(result, "classification"),
        },
        {
          label: "ROC Reg.",
          pos: "16–21",
          value: result.normalizedValue.slice(15, 21),
          tone: segmentTone(result, "rocRegistrationNumber"),
        },
      ]
    : [];

  return (
    <div className="space-y-4 bg-[#F8FAFC]/80 px-4 py-4 sm:px-6">
      {/* Header strip with copy actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span>
              Line <span className="font-mono font-medium text-[#0B1F3A]">{result.lineNumber}</span>
            </span>
            <span>·</span>
            <span>{result.detectionReason}</span>
          </div>
          {result.originalValue !== result.normalizedValue && (
            <p className="break-all text-[11px] text-[#64748B]">
              Original input{" "}
              <code className="font-mono text-[#334155]">
                {result.originalValue.length > 96
                  ? `${result.originalValue.slice(0, 96)}…`
                  : result.originalValue}
              </code>{" "}
              normalised to{" "}
              <code className="font-mono font-medium text-[#0B1F3A]">
                {result.normalizedValue.length > 96
                  ? `${result.normalizedValue.slice(0, 96)}…`
                  : result.normalizedValue}
              </code>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton
            copied={copiedKey === `${result.id}-id`}
            onClick={() => onCopy(result.normalizedValue, `${result.id}-id`)}
            label="Copy ID"
            copiedLabel="ID Copied"
          />
          <CopyButton
            copied={copiedKey === `${result.id}-summary`}
            onClick={() =>
              onCopy(formatResultForClipboard(result), `${result.id}-summary`)
            }
            label="Copy Summary"
            copiedLabel="Summary Copied"
          />
        </div>
      </div>

      {/* CIN Anatomy visualizer */}
      {canSegmentCin && (
        <div>
          <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            CIN segment breakdown
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {cinSegments.map((seg) => (
              <div
                key={seg.label}
                className={`rounded-lg border px-3 py-2 ${TONE_CLASSES[seg.tone]}`}
              >
                <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-wide opacity-75">
                  <span>{seg.label}</span>
                  <span className="font-mono">pos {seg.pos}</span>
                </div>
                <div className="mt-1 font-mono text-sm font-semibold tracking-wider">
                  {seg.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CIN Decoded fields */}
      {cin && (
        <div className="grid grid-cols-1 gap-3 rounded-lg border border-[#E2E8F0] bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="text-[11px] font-medium text-[#64748B]">Listing Status</div>
            <div className="mt-0.5 text-xs font-semibold text-[#0B1F3A]">
              {cin.listingStatus
                ? `${cin.listingStatus.label} (${cin.listingStatus.code})`
                : "Invalid / undecodable"}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#64748B]">
              State / Union Territory
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#0B1F3A]">
              {cin.state?.name ? (
                <>
                  {cin.state.name} ({cin.state.code})
                  {cin.state.legacy && (
                    <span className="ml-1.5 font-normal text-[#B45309]">
                      · Legacy → {cin.state.replacedBy}
                    </span>
                  )}
                </>
              ) : cin.state?.code ? (
                <span className="text-[#B91C1C]">Unrecognised ({cin.state.code})</span>
              ) : (
                "Invalid"
              )}
            </div>
            {cin.state?.roc && (
              <div className="mt-0.5 text-[11px] text-[#64748B]">{cin.state.roc}</div>
            )}
            {cin.state?.notes && (
              <div className="mt-0.5 text-[11px] text-[#64748B]">{cin.state.notes}</div>
            )}
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#64748B]">
              Incorporation Year
            </div>
            <div className="mt-0.5 font-mono text-xs font-semibold text-[#0B1F3A] tabular-nums">
              {cin.incorporationYear ?? "Invalid / out of range"}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#64748B]">
              Company Classification
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#0B1F3A]">
              {cin.classification?.label ? (
                <>
                  {cin.classification.label}{" "}
                  <span className="font-mono font-normal text-[#64748B]">
                    ({cin.classification.code})
                  </span>
                </>
              ) : cin.classification?.code ? (
                <span className="text-[#B45309]">
                  Unrecognised ({cin.classification.code})
                </span>
              ) : (
                "Invalid"
              )}
            </div>
            {cin.classification?.description && (
              <div className="mt-0.5 text-[11px] leading-snug text-[#64748B]">
                {cin.classification.description}
              </div>
            )}
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#64748B]">
              Industry / NIC Code
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#0B1F3A]">
              {cin.industry ? (
                <>
                  <span className="font-mono">{cin.industry.code}</span>{" "}
                  <span className="font-normal text-[#334155]">
                    {cin.industry.description
                      ? `— ${cin.industry.description}`
                      : cin.industry.divisionDescription
                        ? `— Div ${cin.industry.divisionCode}: ${cin.industry.divisionDescription}`
                        : "— Not in bundled dictionary"}
                  </span>
                </>
              ) : (
                "Invalid"
              )}
            </div>
            {cin.industry?.matchLevel === "LEGACY_SCHEME_UNMATCHED" && (
              <div className="mt-0.5 text-[11px] text-[#B45309]">
                Pre-2008 legacy NIC-1987/2004 code; NIC-2008 division lookup intentionally skipped to avoid false labels.
              </div>
            )}
            {cin.industry?.matchLevel === "DIVISION_ONLY" && (
              <div className="mt-0.5 text-[11px] text-[#B45309]">
                2-digit division matched only; exact 5-digit code not bundled.
              </div>
            )}
          </div>

          <div>
            <div className="text-[11px] font-medium text-[#64748B]">
              ROC Registration Number
            </div>
            <div className="mt-0.5 font-mono text-xs font-semibold text-[#0B1F3A] tabular-nums">
              {cin.rocRegistrationNumber ?? "Invalid"}
            </div>
            <div className="mt-0.5 text-[11px] text-[#64748B]">
              Leading zeros preserved verbatim
            </div>
          </div>
        </div>
      )}

      {/* LLPIN Decoded explanation */}
      {llpin && (
        <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <div className="text-[11px] font-medium text-[#475569]">
                Normalised LLPIN
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#0B1F3A]">
                {llpin.normalizedIdentifier}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#475569]">
                Display Format
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#1E40AF]">
                {llpin.displayIdentifier}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#475569]">
                Structural Pattern
              </div>
              <div className="mt-0.5 text-xs font-semibold text-[#0B1F3A]">
                {llpin.structuralPattern}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 border-t border-[#BFDBFE]/80 pt-3 text-xs text-[#1E3A8A]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <p className="leading-relaxed">
              {llpin.explanation} State/UT, incorporation year, industry code, and company classification are intentionally shown as not encoded.
            </p>
          </div>
        </div>
      )}

      {/* Errors and warnings */}
      <ErrorList errors={result.errors} />
    </div>
  );
}
