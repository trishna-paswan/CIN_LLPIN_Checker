import type { IdentifierInput } from "@/types/identifier";
import { detectIdentifier } from "./detectIdentifier";
import { normalizeInput } from "./normalizeInput";

/**
 * Splits raw multiline input (handling both \r\n and \n), skips blank lines,
 * preserves original 1-indexed line numbers, normalises casing, and assigns
 * a unique row ID per occurrence (never deduplicating at parse time).
 */
export function parseInput(rawInput: string): IdentifierInput[] {
  if (!rawInput) return [];

  const lines = rawInput.split(/\r\n|\r|\n/);
  const parsed: IdentifierInput[] = [];

  for (let idx = 0; idx < lines.length; idx += 1) {
    const rawLine = lines[idx];
    const token = normalizeInput(rawLine);

    if (token.trimmed.length === 0) {
      continue;
    }

    const lineNumber = idx + 1;
    const detection = detectIdentifier(token.normalized, {
      hadStandardLlpinHyphen: token.hyphenAtStandardPos,
    });

    parsed.push({
      id: `row-${lineNumber}-${parsed.length}`,
      originalValue: token.trimmed,
      normalizedValue: token.normalized,
      lineNumber,
      identifierType: detection.type,
      detectionReason: detection.reason,
      hasInternalWhitespace: token.hasInternalWhitespace,
    });
  }

  return parsed;
}
