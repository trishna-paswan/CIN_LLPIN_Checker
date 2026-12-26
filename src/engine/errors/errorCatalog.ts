import type { ErrorSeverity } from "@/types/validation";

export interface ErrorCatalogEntry {
  code: string;
  severity: ErrorSeverity;
  field: string;
  defaultMessage: string;
  priority: number;
}

/**
 * Error priority ordering (lower number = higher priority):
 * 1. Identifier detection errors
 * 2. Length errors
 * 3. Character errors
 * 4. Segment errors
 * 5. Reference dictionary errors
 * 6. Historical-code warnings
 * 7. Duplicate warnings
 */
export const ERROR_CATALOG = {
  "UNK-001": {
    code: "UNK-001",
    severity: "ERROR",
    field: "identifier",
    defaultMessage:
      "Could not recognise input as a CIN (21 characters) or LLPIN (7 characters).",
    priority: 1,
  },
  "COM-001": {
    code: "COM-001",
    severity: "ERROR",
    field: "whitespace",
    defaultMessage: "Identifier contains internal whitespace or tab characters.",
    priority: 3,
  },
  "COM-002": {
    code: "COM-002",
    severity: "ERROR",
    field: "characters",
    defaultMessage:
      "Identifier contains non-ASCII, symbol, or lookalike characters.",
    priority: 3,
  },
  "COM-003": {
    code: "COM-003",
    severity: "ERROR",
    field: "system",
    defaultMessage:
      "An unexpected error occurred while validating this identifier row.",
    priority: 1,
  },
  "CIN-001": {
    code: "CIN-001",
    severity: "ERROR",
    field: "length",
    defaultMessage: "CIN must be exactly 21 characters long.",
    priority: 2,
  },
  "CIN-002": {
    code: "CIN-002",
    severity: "ERROR",
    field: "characters",
    defaultMessage: "CIN must contain only ASCII letters (A-Z) and digits (0-9).",
    priority: 3,
  },
  "CIN-003": {
    code: "CIN-003",
    severity: "ERROR",
    field: "listingStatus",
    defaultMessage:
      "Listing status character at position 1 must be 'L' (Listed) or 'U' (Unlisted).",
    priority: 4,
  },
  "CIN-004": {
    code: "CIN-004",
    severity: "ERROR",
    field: "industryCode",
    defaultMessage:
      "Industry / NIC segment at positions 2-6 must contain exactly 5 numeric digits.",
    priority: 4,
  },
  "CIN-005": {
    code: "CIN-005",
    severity: "WARNING",
    field: "industryCode",
    defaultMessage:
      "5-digit NIC code was not matched exactly in the bundled reference dictionary.",
    priority: 5,
  },
  "CIN-006": {
    code: "CIN-006",
    severity: "ERROR",
    field: "stateCode",
    defaultMessage:
      "Unrecognised state or union territory code at positions 7-8.",
    priority: 5,
  },
  "CIN-007": {
    code: "CIN-007",
    severity: "WARNING",
    field: "stateCode",
    defaultMessage:
      "Historical or legacy state/UT code detected. Valid on older registrations.",
    priority: 6,
  },
  "CIN-008": {
    code: "CIN-008",
    severity: "ERROR",
    field: "stateCode",
    defaultMessage:
      "State/UT segment at positions 7-8 must contain 2 alphabetic letters.",
    priority: 4,
  },
  "CIN-009": {
    code: "CIN-009",
    severity: "ERROR",
    field: "incorporationYear",
    defaultMessage:
      "Incorporation year at positions 9-12 must be a 4-digit year within a plausible range.",
    priority: 4,
  },
  "CIN-010": {
    code: "CIN-010",
    severity: "ERROR",
    field: "classification",
    defaultMessage:
      "Classification code at positions 13-15 must contain 3 uppercase letters.",
    priority: 4,
  },
  "CIN-011": {
    code: "CIN-011",
    severity: "WARNING",
    field: "classification",
    defaultMessage:
      "Classification code is not listed in the bundled standard MCA dictionary.",
    priority: 5,
  },
  "CIN-012": {
    code: "CIN-012",
    severity: "WARNING",
    field: "classification",
    defaultMessage:
      "Classification code is marked as legacy or community-reported; confirm on MCA.",
    priority: 6,
  },
  "CIN-013": {
    code: "CIN-013",
    severity: "ERROR",
    field: "rocRegistrationNumber",
    defaultMessage:
      "ROC registration number at positions 16-21 must contain exactly 6 numeric digits.",
    priority: 4,
  },
  "LLP-001": {
    code: "LLP-001",
    severity: "ERROR",
    field: "length",
    defaultMessage:
      "LLPIN must contain exactly 7 alphanumeric characters (excluding the optional hyphen).",
    priority: 2,
  },
  "LLP-002": {
    code: "LLP-002",
    severity: "ERROR",
    field: "characters",
    defaultMessage:
      "LLPIN must contain only ASCII letters (A-Z), digits (0-9), and an optional hyphen after position 3.",
    priority: 3,
  },
  "LLP-003": {
    code: "LLP-003",
    severity: "ERROR",
    field: "pattern",
    defaultMessage:
      "LLPIN does not match the standard MCA AAA-1234 pattern (3 letters followed by 4 digits).",
    priority: 4,
  },
  "LLP-004": {
    code: "LLP-004",
    severity: "WARNING",
    field: "pattern",
    defaultMessage:
      "LLPIN meets the 7-character length rule but differs from the observed AAA-1234 pattern.",
    priority: 5,
  },
  "DUP-001": {
    code: "DUP-001",
    severity: "WARNING",
    field: "duplicate",
    defaultMessage:
      "Duplicate identifier detected after normalisation.",
    priority: 7,
  },
} as const satisfies Record<string, ErrorCatalogEntry>;

export type ErrorCode = keyof typeof ERROR_CATALOG;
