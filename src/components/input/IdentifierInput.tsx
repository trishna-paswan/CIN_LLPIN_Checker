"use client";

import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { countInputMetrics } from "@/utils/formatters";
import { InputHelp } from "./InputHelp";
import { InputToolbar } from "./InputToolbar";

interface IdentifierInputProps {
  value: string;
  onChange: (value: string) => void;
  onValidate: () => void;
  onClear: () => void;
  onLoadSample: () => void;
  llpinMode: "STRICT_OBSERVED" | "LENGTH_ONLY";
  onLlpinModeChange: (mode: "STRICT_OBSERVED" | "LENGTH_ONLY") => void;
  isValidating: boolean;
  inputError: string | null;
}

const PLACEHOLDER_TEXT = `Paste one CIN or LLPIN per line — mixed lists and lowercase are supported:

U72900KA2020PTC134567
L85110KA1981PLC013115
AAS-2513
u62011mh2022opc389012`;

export function IdentifierInput({
  value,
  onChange,
  onValidate,
  onClear,
  onLoadSample,
  llpinMode,
  onLlpinModeChange,
  isValidating,
  inputError,
}: IdentifierInputProps) {
  const { characters, nonEmptyLines } = countInputMetrics(value);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      if (!isValidating) {
        onValidate();
      }
    }
  };

  return (
    <section id="validator" className="card-surface overflow-hidden rounded-xl">
      <InputToolbar
        characters={characters}
        nonEmptyLines={nonEmptyLines}
        llpinMode={llpinMode}
        onLlpinModeChange={onLlpinModeChange}
        onLoadSample={onLoadSample}
        onClear={onClear}
        hasInput={value.length > 0}
        disabled={isValidating}
      />

      <div className="p-4 sm:p-6">
        <div className="relative">
          <textarea
            id="identifiers-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={PLACEHOLDER_TEXT}
            rows={7}
            spellCheck={false}
            autoCapitalize="characters"
            autoComplete="off"
            autoCorrect="off"
            aria-describedby="input-hint"
            className="block w-full resize-y rounded-lg border border-[#CBD5E1] bg-white px-4 py-3.5 font-mono text-[13px] leading-relaxed tracking-[0.01em] text-[#0B1F3A] placeholder:font-sans placeholder:text-[13px] placeholder:tracking-normal placeholder:text-[#94A3B8] transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/10"
          />
        </div>

        {inputError && (
          <div
            role="alert"
            className="mt-3 flex items-center gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{inputError}</span>
          </div>
        )}

        <div
          id="input-hint"
          className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-xs text-[#64748B]">
            One identifier per line. Press{" "}
            <kbd className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#334155]">
              ⌘/Ctrl
            </kbd>{" "}
            +{" "}
            <kbd className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#334155]">
              Enter
            </kbd>{" "}
            to run validation.
          </p>

          <button
            type="button"
            onClick={onValidate}
            disabled={isValidating}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF] focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/25 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isValidating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Validating...</span>
              </>
            ) : (
              <>
                <span>
                  Validate All
                  {nonEmptyLines > 0 ? ` (${nonEmptyLines.toLocaleString("en-IN")})` : ""}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>

      <InputHelp />
    </section>
  );
}
