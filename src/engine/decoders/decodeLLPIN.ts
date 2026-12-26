import llpinRulesJson from "@/data/llpin-rules.json";
import type { LlpinRulesDataset } from "@/types/referenceData";
import type { LLPINDecoded } from "@/types/result";

const llpinRules = llpinRulesJson as LlpinRulesDataset;
const STRICT_LLPIN_REGEX = new RegExp(llpinRules.strictObservedPattern.regex);

export function decodeLLPIN(normalized: string): LLPINDecoded {
  const matchesStrict = STRICT_LLPIN_REGEX.test(normalized);
  const alphabeticPart = matchesStrict ? normalized.slice(0, 3) : undefined;
  const numericPart = matchesStrict ? normalized.slice(3, 7) : undefined;
  const displayIdentifier =
    normalized.length === 7
      ? `${normalized.slice(0, 3)}-${normalized.slice(3, 7)}`
      : normalized;

  return {
    kind: "LLPIN",
    normalizedIdentifier: normalized,
    displayIdentifier,
    alphabeticPart,
    numericPart,
    structuralPattern: matchesStrict
      ? "AAA-1234 (3 letters + 4 digits)"
      : "7-character alphanumeric",
    matchesStrictPattern: matchesStrict,
    state: null,
    incorporationYear: null,
    industryCode: null,
    companyClassification: null,
    explanation: llpinRules.limitations,
  };
}
