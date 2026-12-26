import type { ValidationError, ValidationErrorPosition } from "@/types/validation";
import { ERROR_CATALOG, type ErrorCode } from "./errorCatalog";

interface CreateErrorOverrides {
  message?: string;
  position?: ValidationErrorPosition;
  actualValue?: string;
  expectedValue?: string;
  severity?: "ERROR" | "WARNING";
}

export function createValidationError(
  code: ErrorCode,
  overrides: CreateErrorOverrides = {}
): ValidationError {
  const entry = ERROR_CATALOG[code];
  return {
    code: entry.code,
    severity: overrides.severity ?? entry.severity,
    field: entry.field,
    message: overrides.message ?? entry.defaultMessage,
    position: overrides.position,
    actualValue: overrides.actualValue,
    expectedValue: overrides.expectedValue,
    priority: entry.priority,
  };
}

export function sortValidationErrors(errors: ValidationError[]): ValidationError[] {
  return [...errors].sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    if (a.position && b.position) return a.position.start - b.position.start;
    return a.code.localeCompare(b.code);
  });
}
