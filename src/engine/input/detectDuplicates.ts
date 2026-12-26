import type { ValidationResult } from "@/types/result";
import { createValidationError, sortValidationErrors } from "../errors/createValidationError";

/**
 * Detects duplicate identifiers after normalisation.
 * - First occurrence is marked isDuplicate: false
 * - Every subsequent occurrence is preserved and flagged with firstOccurrenceLine
 * - Total occurrenceCount is attached to every row sharing that normalised value
 */
export function detectDuplicates(results: ValidationResult[]): ValidationResult[] {
  const firstLineByKey = new Map<string, number>();
  const countByKey = new Map<string, number>();

  for (const result of results) {
    const key = result.normalizedValue;
    if (!firstLineByKey.has(key)) {
      firstLineByKey.set(key, result.lineNumber);
    }
    countByKey.set(key, (countByKey.get(key) ?? 0) + 1);
  }

  return results.map((result) => {
    const key = result.normalizedValue;
    const firstLine = firstLineByKey.get(key) ?? result.lineNumber;
    const occurrenceCount = countByKey.get(key) ?? 1;
    const isDuplicate = firstLine !== result.lineNumber;

    if (!isDuplicate) {
      return {
        ...result,
        duplicate: {
          isDuplicate: false,
          occurrenceCount,
        },
      };
    }

    const duplicateWarning = createValidationError("DUP-001", {
      message: `Duplicate of line ${firstLine} (appears ${occurrenceCount} times in this batch).`,
      actualValue: result.normalizedValue,
      expectedValue: "Unique identifier",
    });

    const warnings = [
      ...result.warnings,
      `Duplicate of line ${firstLine} (${occurrenceCount} total occurrences)`,
    ];

    return {
      ...result,
      errors: sortValidationErrors([...result.errors, duplicateWarning]),
      warnings,
      duplicate: {
        isDuplicate: true,
        firstOccurrenceLine: firstLine,
        occurrenceCount,
      },
    };
  });
}
