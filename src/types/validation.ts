export type ErrorSeverity = "ERROR" | "WARNING";

export interface ValidationErrorPosition {
  start: number;
  end: number;
}

export interface ValidationError {
  code: string;
  severity: ErrorSeverity;
  field: string;
  message: string;
  position?: ValidationErrorPosition;
  actualValue?: string;
  expectedValue?: string;
  priority: number;
}

export interface ProcessingOptions {
  llpinMode: "STRICT_OBSERVED" | "LENGTH_ONLY";
  maxYearOffset?: number;
  minYear?: number;
}
