import type { IdentifierType } from "@/types/identifier";

export interface DetectionOutcome {
  type: IdentifierType;
  reason: string;
}

/**
 * Candidate-detection engine (not a validity check).
 * Classifies probable CINs (even with missing/extra characters) and probable LLPINs
 * so users receive actionable segment-level errors instead of generic "Unknown".
 */
export function detectIdentifier(
  normalizedValue: string,
  options?: { hadStandardLlpinHyphen?: boolean }
): DetectionOutcome {
  const compact = normalizedValue.replace(/[\s\t]+/g, "");
  const len = compact.length;

  // Exact lengths
  if (len === 21) {
    return { type: "CIN", reason: "21-character identifier (CIN length)" };
  }

  if (len === 7) {
    // Disambiguate a 7-char string: if it's purely numeric it's still not clearly CIN
    if (options?.hadStandardLlpinHyphen) {
      return {
        type: "LLPIN",
        reason: "Standard hyphenated 7-character LLPIN format (AAA-1234)",
      };
    }
    return { type: "LLPIN", reason: "7-character identifier (LLPIN length)" };
  }

  // Probable LLPIN with optional hyphen at position 3 (e.g., AA-1234 or AAB-12345)
  if (/^[A-Z]{2,4}-?[0-9]{3,5}$/.test(compact) && len >= 6 && len <= 9) {
    return {
      type: "LLPIN",
      reason: "Resembles LLPIN alphabetic-numeric structure",
    };
  }

  // Probable CIN: starts with L or U (or near-CIN length 18-24 with digits + state/class letters)
  if (
    len >= 18 &&
    len <= 24 &&
    (/^[LU][0-9]/.test(compact) || /[A-Z]{2}[0-9]{4}[A-Z]{3}/.test(compact))
  ) {
    return {
      type: "CIN",
      reason: `Near-CIN length (${len} chars) with CIN-like prefix or segments`,
    };
  }

  // Shortened malformed CIN starting with L/U + 5 digits
  if (len >= 12 && len <= 26 && /^[LU][0-9]{5}/.test(compact)) {
    return {
      type: "CIN",
      reason: `Starts with CIN listing/industry prefix (${len} chars)`,
    };
  }

  // Near-LLPIN purely 6 or 8 alphanumeric characters with mixed letters and digits
  if (
    (len === 6 || len === 8) &&
    /^[A-Z]{3}[0-9]{3,5}$/.test(compact)
  ) {
    return {
      type: "LLPIN",
      reason: `Near-LLPIN length (${len} chars) matching prefix + digits`,
    };
  }

  return {
    type: "UNKNOWN",
    reason: "Does not resemble a 21-character CIN or 7-character LLPIN",
  };
}
