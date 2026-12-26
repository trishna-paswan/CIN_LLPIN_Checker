import legacyCodesJson from "@/data/legacy-codes.json";
import nicCodesJson from "@/data/nic-codes.json";
import statesJson from "@/data/states.json";
import type {
  LegacyCodesDataset,
  NicCodesDataset,
  StatesDataset,
} from "@/types/referenceData";
import type { CINDecoded } from "@/types/result";
import { isAsciiAlpha, isAsciiDigits } from "../validators/validateCommon";
import { decodeClassification } from "./decodeClassification";

const statesData = statesJson as StatesDataset;
const legacyCodesData = legacyCodesJson as LegacyCodesDataset;
const nicCodesData = nicCodesJson as NicCodesDataset;

export interface CINSegments {
  listing: string;
  industry: string;
  state: string;
  year: string;
  classification: string;
  roc: string;
}

export function extractCINSegments(normalized: string): CINSegments | null {
  if (normalized.length !== 21) return null;
  return {
    listing: normalized.slice(0, 1),
    industry: normalized.slice(1, 6),
    state: normalized.slice(6, 8),
    year: normalized.slice(8, 12),
    classification: normalized.slice(12, 15),
    roc: normalized.slice(15, 21),
  };
}

export function decodeCINSegments(
  segments: CINSegments,
  yearRange: { min: number; max: number }
): CINDecoded {
  const decoded: CINDecoded = { kind: "CIN" };

  // 1. Listing status (pos 1)
  if (segments.listing === "L") {
    decoded.listingStatus = { code: "L", label: "Listed" };
  } else if (segments.listing === "U") {
    decoded.listingStatus = { code: "U", label: "Unlisted" };
  }

  // 2. Industry / NIC code (pos 2-6)
  // Resolve incorporation year first so pre-2008 CINs do not falsely fall back to NIC-2008 divisions.
  const numericYearCheck = isAsciiDigits(segments.year)
    ? Number.parseInt(segments.year, 10)
    : undefined;
  const isPre2008 =
    numericYearCheck !== undefined &&
    numericYearCheck >= yearRange.min &&
    numericYearCheck < 2008;

  if (isAsciiDigits(segments.industry)) {
    const exactDescription = nicCodesData.exactCodes[segments.industry];
    const divisionCode = segments.industry.slice(0, 2);
    const divisionDescription = nicCodesData.divisions[divisionCode];

    if (exactDescription) {
      decoded.industry = {
        code: segments.industry,
        description: exactDescription,
        divisionCode: isPre2008 ? undefined : divisionCode,
        divisionDescription: isPre2008 ? undefined : divisionDescription,
        recognized: true,
        matchLevel: "EXACT_5_DIGIT",
      };
    } else if (isPre2008) {
      // Avoid assigning a potentially wrong NIC-2008 division label to pre-2008 NIC-1987/2004 codes
      decoded.industry = {
        code: segments.industry,
        divisionCode,
        recognized: false,
        matchLevel: "LEGACY_SCHEME_UNMATCHED",
      };
    } else if (divisionDescription) {
      decoded.industry = {
        code: segments.industry,
        divisionCode,
        divisionDescription,
        recognized: false,
        matchLevel: "DIVISION_ONLY",
      };
    } else {
      decoded.industry = {
        code: segments.industry,
        recognized: false,
        matchLevel: "UNRECOGNISED",
      };
    }
  }

  // 3. State / UT code (pos 7-8)
  if (isAsciiAlpha(segments.state)) {
    const currentState = statesData.codes[segments.state];
    const legacyState = legacyCodesData.codes[segments.state];

    if (currentState) {
      decoded.state = {
        code: segments.state,
        name: currentState.name,
        category: currentState.category,
        roc: currentState.roc,
        legacy: false,
        notes: currentState.notes,
      };
    } else if (legacyState) {
      decoded.state = {
        code: segments.state,
        name: legacyState.name,
        category: legacyState.category,
        legacy: true,
        replacedBy: legacyState.replacedBy,
        notes: legacyState.notes,
      };
    } else {
      decoded.state = {
        code: segments.state,
        legacy: false,
      };
    }
  }

  // 4. Incorporation year (pos 9-12)
  if (isAsciiDigits(segments.year)) {
    const numericYear = Number.parseInt(segments.year, 10);
    if (numericYear >= yearRange.min && numericYear <= yearRange.max) {
      decoded.incorporationYear = numericYear;
    }
  }

  // 5. Company classification (pos 13-15)
  if (isAsciiAlpha(segments.classification)) {
    decoded.classification = decodeClassification(segments.classification);
  }

  // 6. ROC registration number (pos 16-21) — preserve leading zeros as string
  if (isAsciiDigits(segments.roc)) {
    decoded.rocRegistrationNumber = segments.roc;
  }

  return decoded;
}
