export type IdentifierType = "CIN" | "LLPIN" | "UNKNOWN";

export type FormatStatus = "VALID" | "INVALID" | "UNKNOWN";

export type ReferenceStatus =
  | "RECOGNISED"
  | "UNRECOGNISED"
  | "LEGACY"
  | "NOT_CHECKED";

export interface IdentifierInput {
  id: string;
  originalValue: string;
  normalizedValue: string;
  lineNumber: number;
  identifierType: IdentifierType;
  detectionReason: string;
  hasInternalWhitespace: boolean;
}
