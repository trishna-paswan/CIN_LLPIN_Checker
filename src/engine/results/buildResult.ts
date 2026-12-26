import type { IdentifierInput } from "@/types/identifier";
import type { ValidationResult } from "@/types/result";
import type { ProcessingOptions } from "@/types/validation";
import { createValidationError } from "../errors/createValidationError";
import { validateCIN } from "../validators/validateCIN";
import { validateLLPIN } from "../validators/validateLLPIN";

/**
 * Validates a single IdentifierInput with row-level error isolation
 * so one malformed row can never interrupt the rest of a bulk batch.
 */
export function buildResult(
  input: IdentifierInput,
  options?: Partial<ProcessingOptions>
): ValidationResult {
  try {
    if (input.identifierType === "CIN") {
      const outcome = validateCIN(input, options);
      return {
        id: input.id,
        lineNumber: input.lineNumber,
        originalValue: input.originalValue,
        normalizedValue: input.normalizedValue,
        identifierType: "CIN",
        detectionReason: input.detectionReason,
        formatStatus: outcome.formatStatus,
        referenceStatus: outcome.referenceStatus,
        decoded: outcome.decoded,
        errors: outcome.errors,
        warnings: outcome.warnings,
        duplicate: { isDuplicate: false, occurrenceCount: 1 },
      };
    }

    if (input.identifierType === "LLPIN") {
      const outcome = validateLLPIN(input, options);
      return {
        id: input.id,
        lineNumber: input.lineNumber,
        originalValue: input.originalValue,
        normalizedValue: input.normalizedValue,
        identifierType: "LLPIN",
        detectionReason: input.detectionReason,
        formatStatus: outcome.formatStatus,
        referenceStatus: outcome.referenceStatus,
        decoded: outcome.decoded,
        errors: outcome.errors,
        warnings: outcome.warnings,
        duplicate: { isDuplicate: false, occurrenceCount: 1 },
      };
    }

    return {
      id: input.id,
      lineNumber: input.lineNumber,
      originalValue: input.originalValue,
      normalizedValue: input.normalizedValue,
      identifierType: "UNKNOWN",
      detectionReason: input.detectionReason,
      formatStatus: "UNKNOWN",
      referenceStatus: "NOT_CHECKED",
      decoded: null,
      errors: [
        createValidationError("UNK-001", {
          actualValue: input.originalValue,
          expectedValue: "21-char CIN or 7-char LLPIN (AAA-1234)",
        }),
      ],
      warnings: [],
      duplicate: { isDuplicate: false, occurrenceCount: 1 },
    };
  } catch {
    return {
      id: input.id,
      lineNumber: input.lineNumber,
      originalValue: input.originalValue,
      normalizedValue: input.normalizedValue,
      identifierType: input.identifierType,
      detectionReason: input.detectionReason,
      formatStatus: "INVALID",
      referenceStatus: "NOT_CHECKED",
      decoded: null,
      errors: [createValidationError("COM-003")],
      warnings: [],
      duplicate: { isDuplicate: false, occurrenceCount: 1 },
    };
  }
}
