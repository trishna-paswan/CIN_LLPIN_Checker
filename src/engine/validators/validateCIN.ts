import type { IdentifierInput, ReferenceStatus } from "@/types/identifier";
import type { CINDecoded } from "@/types/result";
import type { ProcessingOptions, ValidationError } from "@/types/validation";
import { decodeCINSegments, extractCINSegments } from "../decoders/decodeCIN";
import { createValidationError, sortValidationErrors } from "../errors/createValidationError";
import {
  findInvalidCharPositions,
  hasNonAsciiCharacters,
  isAsciiAlpha,
  isAsciiAlphanumeric,
  isAsciiDigits,
} from "./validateCommon";

export interface CINValidationOutcome {
  formatStatus: "VALID" | "INVALID";
  referenceStatus: ReferenceStatus;
  decoded: CINDecoded | null;
  errors: ValidationError[];
  warnings: string[];
}

const DEFAULT_MIN_YEAR = 1850;

export function validateCIN(
  input: IdentifierInput,
  options?: Partial<ProcessingOptions>
): CINValidationOutcome {
  const normalized = input.normalizedValue;
  const errors: ValidationError[] = [];
  const warnings: string[] = [];
  const currentYear = new Date().getFullYear();
  const minYear = options?.minYear ?? DEFAULT_MIN_YEAR;
  const maxYear = currentYear + (options?.maxYearOffset ?? 0);

  // Check internal whitespace
  if (input.hasInternalWhitespace) {
    const ws = findInvalidCharPositions(normalized, /[^\s\t]/);
    errors.push(
      createValidationError("COM-001", {
        position: ws ? { start: ws.start, end: ws.end } : undefined,
        actualValue: normalized,
        expectedValue: "Continuous 21-character identifier without spaces",
      })
    );
  }

  // Check non-ASCII or disallowed characters
  if (hasNonAsciiCharacters(normalized)) {
    const bad = findInvalidCharPositions(normalized, /[A-Z0-9]/);
    errors.push(
      createValidationError("COM-002", {
        position: bad ? { start: bad.start, end: bad.end } : undefined,
        actualValue: bad?.chars,
        expectedValue: "ASCII uppercase letters (A-Z) and digits (0-9) only",
      })
    );
  } else if (!isAsciiAlphanumeric(normalized) && !input.hasInternalWhitespace) {
    const bad = findInvalidCharPositions(normalized, /[A-Z0-9]/);
    errors.push(
      createValidationError("CIN-002", {
        position: bad ? { start: bad.start, end: bad.end } : undefined,
        actualValue: bad?.chars,
        expectedValue: "ASCII letters (A-Z) and digits (0-9) only",
      })
    );
  }

  // Check length (exact 21 chars)
  if (normalized.length !== 21) {
    errors.push(
      createValidationError("CIN-001", {
        message: `Expected 21 characters for CIN, but received ${normalized.length}.`,
        position: { start: 1, end: Math.max(normalized.length, 1) },
        actualValue: `${normalized.length} characters`,
        expectedValue: "21 characters",
      })
    );

    return {
      formatStatus: "INVALID",
      referenceStatus: "NOT_CHECKED",
      decoded: null,
      errors: sortValidationErrors(errors),
      warnings,
    };
  }

  // Extract 6 segments and validate every segment independently
  const segments = extractCINSegments(normalized)!;
  const decoded = decodeCINSegments(segments, { min: minYear, max: maxYear });

  let hasFormatError = errors.some((e) => e.severity === "ERROR");
  let hasReferenceUnrecognised = false;
  let hasLegacy = false;

  // Position 1: Listing status (L or U)
  if (segments.listing !== "L" && segments.listing !== "U") {
    hasFormatError = true;
    errors.push(
      createValidationError("CIN-003", {
        position: { start: 1, end: 1 },
        actualValue: segments.listing,
        expectedValue: "'L' (Listed) or 'U' (Unlisted)",
      })
    );
  }

  // Positions 2-6: Industry / NIC code (5 digits)
  if (!isAsciiDigits(segments.industry)) {
    hasFormatError = true;
    errors.push(
      createValidationError("CIN-004", {
        position: { start: 2, end: 6 },
        actualValue: segments.industry,
        expectedValue: "5 numeric digits (00000-99999)",
      })
    );
  } else if (decoded.industry?.matchLevel === "LEGACY_SCHEME_UNMATCHED") {
    const msg = `Pre-2008 NIC code ${segments.industry} uses legacy NIC-1987/2004 numbering and was not matched exactly in the bundled table. Verify against MCA master data rather than NIC-2008 divisions.`;
    errors.push(
      createValidationError("CIN-005", {
        message: msg,
        position: { start: 2, end: 6 },
        actualValue: segments.industry,
        expectedValue: "Verify exact 5-digit legacy NIC-1987/2004 code on MCA",
      })
    );
    warnings.push(msg);
  } else if (decoded.industry?.matchLevel === "DIVISION_ONLY") {
    const msg = `Exact 5-digit NIC code ${segments.industry} not in bundled table; matched 2-digit division ${decoded.industry.divisionCode} (${decoded.industry.divisionDescription}).`;
    errors.push(
      createValidationError("CIN-005", {
        message: msg,
        position: { start: 2, end: 6 },
        actualValue: segments.industry,
        expectedValue: "Verify exact 5-digit code against NIC-2008 / MCA",
      })
    );
    warnings.push(msg);
  } else if (decoded.industry?.matchLevel === "UNRECOGNISED") {
    hasReferenceUnrecognised = true;
    const msg = `NIC code ${segments.industry} (and division ${segments.industry.slice(0, 2)}) not found in bundled NIC-2008 reference.`;
    errors.push(
      createValidationError("CIN-005", {
        message: msg,
        position: { start: 2, end: 6 },
        actualValue: segments.industry,
        expectedValue: "Recognised NIC-2008 / legacy MCA industry code",
      })
    );
    warnings.push(msg);
  }

  // Positions 7-8: State / UT code
  if (!isAsciiAlpha(segments.state)) {
    hasFormatError = true;
    errors.push(
      createValidationError("CIN-008", {
        position: { start: 7, end: 8 },
        actualValue: segments.state,
        expectedValue: "2 uppercase alphabetic letters (e.g., MH, KA, DL)",
      })
    );
  } else if (decoded.state && !decoded.state.name) {
    hasReferenceUnrecognised = true;
    errors.push(
      createValidationError("CIN-006", {
        message: `State/UT code '${segments.state}' at positions 7-8 is not present in the configured current or legacy dictionary.`,
        position: { start: 7, end: 8 },
        actualValue: segments.state,
        expectedValue: "Recognised current or supported legacy state/UT code",
      })
    );
  } else if (decoded.state?.legacy) {
    hasLegacy = true;
    const msg = `Legacy state/UT code '${segments.state}' (${decoded.state.name}). Modern equivalent: ${decoded.state.replacedBy}.`;
    errors.push(
      createValidationError("CIN-007", {
        message: msg,
        position: { start: 7, end: 8 },
        actualValue: segments.state,
        expectedValue: `Current code: ${decoded.state.replacedBy}`,
      })
    );
    warnings.push(msg);
  }

  // Positions 9-12: Incorporation year (4 digits, plausible range)
  if (!isAsciiDigits(segments.year)) {
    hasFormatError = true;
    errors.push(
      createValidationError("CIN-009", {
        message: `Incorporation year '${segments.year}' must contain 4 numeric digits.`,
        position: { start: 9, end: 12 },
        actualValue: segments.year,
        expectedValue: `4-digit year (${minYear}-${maxYear})`,
      })
    );
  } else {
    const yearNum = Number.parseInt(segments.year, 10);
    if (yearNum < minYear || yearNum > maxYear) {
      hasFormatError = true;
      errors.push(
        createValidationError("CIN-009", {
          message: `Incorporation year ${yearNum} is outside the plausible range (${minYear}-${maxYear}).`,
          position: { start: 9, end: 12 },
          actualValue: segments.year,
          expectedValue: `Year between ${minYear} and ${maxYear}`,
        })
      );
    }
  }

  // Positions 13-15: Company classification (3 uppercase letters)
  if (!isAsciiAlpha(segments.classification)) {
    hasFormatError = true;
    errors.push(
      createValidationError("CIN-010", {
        position: { start: 13, end: 15 },
        actualValue: segments.classification,
        expectedValue: "3 uppercase letters (e.g., PTC, PLC, OPC, FTC)",
      })
    );
  } else if (decoded.classification && !decoded.classification.recognized) {
    hasReferenceUnrecognised = true;
    const msg = `Classification code '${segments.classification}' is not in the bundled MCA dictionary.`;
    errors.push(
      createValidationError("CIN-011", {
        message: msg,
        position: { start: 13, end: 15 },
        actualValue: segments.classification,
        expectedValue: "Documented MCA classification code (PTC, PLC, OPC, etc.)",
      })
    );
    warnings.push(msg);
  } else if (
    decoded.classification?.status === "LEGACY" ||
    decoded.classification?.status === "COMMUNITY_REPORTED"
  ) {
    if (decoded.classification.status === "LEGACY") {
      hasLegacy = true;
    }
    const statusLabel =
      decoded.classification.status === "LEGACY" ? "legacy" : "community-reported";
    const msg = `Classification code '${segments.classification}' (${decoded.classification.label}) is ${statusLabel}; verify against MCA master data.`;
    errors.push(
      createValidationError("CIN-012", {
        message: msg,
        position: { start: 13, end: 15 },
        actualValue: segments.classification,
        expectedValue: "Standard documented code or confirm on MCA",
      })
    );
    warnings.push(msg);
  }

  // Positions 16-21: ROC registration number (6 digits)
  if (!isAsciiDigits(segments.roc)) {
    hasFormatError = true;
    errors.push(
      createValidationError("CIN-013", {
        position: { start: 16, end: 21 },
        actualValue: segments.roc,
        expectedValue: "6 numeric digits (000000-999999)",
      })
    );
  }

  const hasAnyErrorSeverity = errors.some((e) => e.severity === "ERROR");
  const formatStatus = hasFormatError ? "INVALID" : "VALID";

  let referenceStatus: ReferenceStatus = "RECOGNISED";
  if (hasReferenceUnrecognised) {
    referenceStatus = "UNRECOGNISED";
  } else if (hasLegacy) {
    referenceStatus = "LEGACY";
  } else if (hasFormatError && !decoded.state?.name && !decoded.classification?.recognized) {
    referenceStatus = "UNRECOGNISED";
  }

  // If only an unrecognised state code error fired, format is INVALID per section 7.1
  if (hasAnyErrorSeverity && formatStatus !== "INVALID") {
    return {
      formatStatus: "INVALID",
      referenceStatus,
      decoded,
      errors: sortValidationErrors(errors),
      warnings,
    };
  }

  return {
    formatStatus,
    referenceStatus,
    decoded,
    errors: sortValidationErrors(errors),
    warnings,
  };
}
