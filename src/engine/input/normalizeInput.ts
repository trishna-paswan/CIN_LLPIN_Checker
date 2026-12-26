export interface NormalizedToken {
  trimmed: string;
  normalized: string;
  hasInternalWhitespace: boolean;
  hadHyphen: boolean;
  hyphenAtStandardPos: boolean;
}

const INTERNAL_WHITESPACE_REGEX = /[\s\t]/;

/**
 * Trims leading/trailing whitespace and normalises casing.
 * Internal spaces and tabs are preserved in the normalised token
 * so the validator explicitly rejects them rather than silently masking errors.
 */
export function normalizeInput(rawLine: string): NormalizedToken {
  const trimmed = rawLine.trim();
  const hasInternalWhitespace = INTERNAL_WHITESPACE_REGEX.test(trimmed);
  const upper = trimmed.toUpperCase();

  const hyphenIndices: number[] = [];
  for (let i = 0; i < upper.length; i += 1) {
    if (upper[i] === "-") {
      hyphenIndices.push(i);
    }
  }

  // Only treat a single hyphen at index 3 of an 8-character string as an LLPIN display hyphen
  const hyphenAtStandardPos =
    !hasInternalWhitespace &&
    upper.length === 8 &&
    hyphenIndices.length === 1 &&
    hyphenIndices[0] === 3;

  const normalized = hyphenAtStandardPos
    ? `${upper.slice(0, 3)}${upper.slice(4)}`
    : upper;

  return {
    trimmed,
    normalized,
    hasInternalWhitespace,
    hadHyphen: hyphenIndices.length > 0,
    hyphenAtStandardPos,
  };
}
