import type { ValidationResult, ValidationSummary } from "@/types/result";

export function aggregateResults(
  results: ValidationResult[],
  processingTimeMs: number,
  strategyUsed: "SYNC" | "BATCH" | "WORKER" = "SYNC"
): ValidationSummary {
  let valid = 0;
  let invalid = 0;
  let unknown = 0;
  let cinCount = 0;
  let llpinCount = 0;
  let duplicateOccurrences = 0;
  let legacyCount = 0;
  let warningCount = 0;
  const uniqueKeys = new Set<string>();

  for (const r of results) {
    uniqueKeys.add(r.normalizedValue);

    if (r.formatStatus === "VALID") valid += 1;
    else if (r.formatStatus === "INVALID") invalid += 1;
    else unknown += 1;

    if (r.identifierType === "CIN") cinCount += 1;
    else if (r.identifierType === "LLPIN") llpinCount += 1;

    if (r.duplicate.isDuplicate) duplicateOccurrences += 1;
    if (r.referenceStatus === "LEGACY") legacyCount += 1;
    if (r.warnings.length > 0) warningCount += 1;
  }

  return {
    total: results.length,
    valid,
    invalid,
    unknown,
    cinCount,
    llpinCount,
    duplicateOccurrences,
    uniqueIdentifiers: uniqueKeys.size,
    legacyCount,
    warningCount,
    processingTimeMs,
    strategyUsed,
  };
}
