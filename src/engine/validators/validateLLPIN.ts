import llpinRulesJson from "@/data/llpin-rules.json";
import type { IdentifierInput, ReferenceStatus } from "@/types/identifier";
import type { LlpinRulesDataset } from "@/types/referenceData";
import type { LLPINDecoded } from "@/types/result";
import type { ProcessingOptions, ValidationError } from "@/types/validation";
import { decodeLLPIN } from "../decoders/decodeLLPIN";
import { createValidationError, sortValidationErrors } from "../errors/createValidationError";
import {
  findInvalidCharPositions,
  hasNonAsciiCharacters,
  isAsciiAlphanumeric,
} from "./validateCommon";

const llpinRules = llpinRulesJson as LlpinRulesDataset;
const STRICT_LLPIN_REGEX = new RegExp(llpinRules.strictObservedPattern.regex);

export interface LLPINValidationOutcome {
  formatStatus: "VALID" | "INVALID";
  referenceStatus: ReferenceStatus;
  decoded: LLPINDecoded | null;
  errors: ValidationError[];
  warnings: string[];
}

export function validateLLPIN(
  input: IdentifierInput,
  options?: Partial<ProcessingOptions>
): LLPINValidationOutcome {
  const normalized = input.normalizedValue;
  const llpinMode = options?.llpinMode ?? "STRICT_OBSERVED";
  const errors: ValidationError[] = [];
  const warnings: string[] = [];

  if (input.hasInternalWhitespace) {
    const ws = findInvalidCharPositions(normalized, /[^\s\t]/);
    errors.push(
      createValidationError("COM-001", {
        position: ws ? { start: ws.start, end: ws.end } : undefined,
        actualValue: normalized,
        expectedValue: "7-character identifier (e.g., AAS-2513 or AAS2513)",
      })
    );
  }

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
      createValidationError("LLP-002", {
        position: bad ? { start: bad.start, end: bad.end } : undefined,
        actualValue: bad?.chars,
        expectedValue: "ASCII letters (A-Z), digits (0-9), and optional hyphen after position 3",
      })
    );
  }

  // Official length rule: exactly 7 alphanumeric characters (hyphen already stripped if standard)
  if (normalized.length !== llpinRules.officialLengthRule.length) {
    errors.push(
      createValidationError("LLP-001", {
        message: `Expected 7 alphanumeric characters for LLPIN (excluding optional hyphen), but received ${normalized.length}.`,
        position: { start: 1, end: Math.max(normalized.length, 1) },
        actualValue: `${normalized.length} characters`,
        expectedValue: "7 characters (AAA-1234 or AAA1234)",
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

  const decoded = decodeLLPIN(normalized);

  // Separate official length rule from observed AAA-1234 profile
  if (!STRICT_LLPIN_REGEX.test(normalized) && errors.length === 0) {
    const prefix = normalized.slice(0, 3);
    const suffix = normalized.slice(3, 7);
    const detail = !/^[A-Z]{3}$/.test(prefix)
      ? `Positions 1-3 ('${prefix}') must be uppercase letters.`
      : `Positions 4-7 ('${suffix}') must be numeric digits.`;

    if (llpinMode === "STRICT_OBSERVED") {
      errors.push(
        createValidationError("LLP-003", {
          message: `Does not match standard MCA LLPIN pattern AAA-1234. ${detail}`,
          position: !/^[A-Z]{3}$/.test(prefix)
            ? { start: 1, end: 3 }
            : { start: 4, end: 7 },
          actualValue: normalized,
          expectedValue: "3 uppercase letters followed by 4 digits (e.g., AAS-2513)",
        })
      );
    } else {
      const msg = `Meets 7-character alphanumeric rule, but differs from observed AAA-1234 format. ${detail}`;
      errors.push(
        createValidationError("LLP-004", {
          message: msg,
          actualValue: normalized,
          expectedValue: "AAA-1234",
        })
      );
      warnings.push(msg);
    }
  }

  const hasErrors = errors.some((e) => e.severity === "ERROR");

  return {
    formatStatus: hasErrors ? "INVALID" : "VALID",
    referenceStatus: "NOT_CHECKED",
    decoded,
    errors: sortValidationErrors(errors),
    warnings,
  };
}
