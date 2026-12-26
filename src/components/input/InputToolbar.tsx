"use client";

import { FileText, Trash2 } from "lucide-react";

interface InputToolbarProps {
  characters: number;
  nonEmptyLines: number;
  llpinMode: "STRICT_OBSERVED" | "LENGTH_ONLY";
  onLlpinModeChange: (mode: "STRICT_OBSERVED" | "LENGTH_ONLY") => void;
  onLoadSample: () => void;
  onClear: () => void;
  hasInput: boolean;
  disabled?: boolean;
}

export function InputToolbar({
  characters,
  nonEmptyLines,
  llpinMode,
  onLlpinModeChange,
  onLoadSample,
  onClear,
  hasInput,
  disabled = false,
}: InputToolbarProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E2E8F0] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <label
          htmlFor="identifiers-input"
          className="text-sm font-semibold text-[#0B1F3A]"
        >
          Enter identifiers
        </label>

        <div className="flex items-center gap-2 text-xs text-[#64748B] tabular-nums">
          <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-medium text-[#334155]">
            {nonEmptyLines.toLocaleString("en-IN")}{" "}
            {nonEmptyLines === 1 ? "identifier" : "identifiers"}
          </span>
          <span>
            {characters.toLocaleString("en-IN")}{" "}
            {characters === 1 ? "char" : "chars"}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div
          className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 text-[11px]"
          role="group"
          aria-label="LLPIN validation profile"
        >
          <button
            type="button"
            onClick={() => onLlpinModeChange("STRICT_OBSERVED")}
            disabled={disabled}
            className={`rounded-md px-2 py-1 font-medium transition-colors ${
              llpinMode === "STRICT_OBSERVED"
                ? "bg-white text-[#0B1F3A] shadow-xs"
                : "text-[#64748B] hover:text-[#0B1F3A]"
            }`}
            title="Enforce observed MCA format: 3 letters + 4 digits (e.g., AAS-2513)"
          >
            LLPIN: AAA-1234
          </button>
          <button
            type="button"
            onClick={() => onLlpinModeChange("LENGTH_ONLY")}
            disabled={disabled}
            className={`rounded-md px-2 py-1 font-medium transition-colors ${
              llpinMode === "LENGTH_ONLY"
                ? "bg-white text-[#0B1F3A] shadow-xs"
                : "text-[#64748B] hover:text-[#0B1F3A]"
            }`}
            title="Accept any 7-character alphanumeric string and warn if outside AAA-1234"
          >
            7-char length
          </button>
        </div>

        <button
          type="button"
          onClick={onLoadSample}
          disabled={disabled}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0B1F3A] disabled:opacity-50"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Load sample</span>
        </button>

        <button
          type="button"
          onClick={onClear}
          disabled={disabled || !hasInput}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1 text-xs font-medium text-[#64748B] transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>
    </div>
  );
}
