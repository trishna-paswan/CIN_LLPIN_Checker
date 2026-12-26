import type {
  FormatStatus,
  IdentifierType,
  ReferenceStatus,
} from "./identifier";
import type { ValidationError } from "./validation";

export interface CINDecoded {
  kind: "CIN";
  listingStatus?: {
    code: "L" | "U";
    label: string;
  };
  industry?: {
    code: string;
    description?: string;
    divisionCode?: string;
    divisionDescription?: string;
    recognized: boolean;
    matchLevel: "EXACT_5_DIGIT" | "DIVISION_ONLY" | "LEGACY_SCHEME_UNMATCHED" | "UNRECOGNISED";
  };
  state?: {
    code: string;
    name?: string;
    category?: "STATE" | "UT";
    roc?: string;
    legacy: boolean;
    replacedBy?: string;
    notes?: string;
  };
  incorporationYear?: number;
  classification?: {
    code: string;
    label?: string;
    description?: string;
    status?: "DOCUMENTED" | "LEGACY" | "COMMUNITY_REPORTED";
    recognized: boolean;
  };
  rocRegistrationNumber?: string;
}

export interface LLPINDecoded {
  kind: "LLPIN";
  normalizedIdentifier: string;
  displayIdentifier: string;
  alphabeticPart?: string;
  numericPart?: string;
  structuralPattern: string;
  matchesStrictPattern: boolean;
  state: null;
  incorporationYear: null;
  industryCode: null;
  companyClassification: null;
  explanation: string;
}

export interface DuplicateMetadata {
  isDuplicate: boolean;
  firstOccurrenceLine?: number;
  occurrenceCount: number;
}

export interface ValidationResult {
  id: string;
  lineNumber: number;
  originalValue: string;
  normalizedValue: string;
  identifierType: IdentifierType;
  detectionReason: string;
  formatStatus: FormatStatus;
  referenceStatus: ReferenceStatus;
  decoded: CINDecoded | LLPINDecoded | null;
  errors: ValidationError[];
  warnings: string[];
  duplicate: DuplicateMetadata;
}

export interface ValidationSummary {
  total: number;
  valid: number;
  invalid: number;
  unknown: number;
  cinCount: number;
  llpinCount: number;
  duplicateOccurrences: number;
  uniqueIdentifiers: number;
  legacyCount: number;
  warningCount: number;
  processingTimeMs: number;
  strategyUsed: "SYNC" | "BATCH" | "WORKER";
}
