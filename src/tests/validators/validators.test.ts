import { describe, expect, it } from "vitest";
import { parseInput } from "@/engine/input/parseInput";
import { validateCIN } from "@/engine/validators/validateCIN";
import { validateLLPIN } from "@/engine/validators/validateLLPIN";

describe("CIN validation & decoding", () => {
  it("validates and decodes a valid 21-character unlisted CIN", () => {
    const [input] = parseInput("U72900KA2020PTC134567");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("VALID");
    expect(outcome.referenceStatus).toBe("RECOGNISED");
    expect(outcome.decoded).toMatchObject({
      listingStatus: { code: "U", label: "Unlisted" },
      industry: { code: "72900", recognized: true, matchLevel: "EXACT_5_DIGIT" },
      state: { code: "KA", name: "Karnataka", legacy: false },
      incorporationYear: 2020,
      classification: { code: "PTC", label: "Private Limited Company", recognized: true },
      rocRegistrationNumber: "134567",
    });
  });

  it("decodes Reliance Industries example L17110MH1973PLC019786 accurately as textiles (Legacy NIC-2004)", () => {
    const [input] = parseInput("L17110MH1973PLC019786");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("VALID");
    expect(outcome.referenceStatus).toBe("RECOGNISED");
    expect(outcome.decoded).toMatchObject({
      listingStatus: { code: "L", label: "Listed" },
      industry: { code: "17110", recognized: true, matchLevel: "EXACT_5_DIGIT" },
      state: { code: "MH", name: "Maharashtra", legacy: false },
      incorporationYear: 1973,
      classification: { code: "PLC", label: "Public Limited Company", recognized: true },
      rocRegistrationNumber: "019786",
    });
    expect(outcome.decoded?.industry?.description?.toLowerCase()).toContain("textile");
  });

  it("does not assign NIC-2008 division labels to unmatched pre-2008 CIN codes", () => {
    const [input] = parseInput("L17999MH1985PLC012345");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("VALID");
    expect(outcome.decoded?.industry?.matchLevel).toBe("LEGACY_SCHEME_UNMATCHED");
    expect(outcome.decoded?.industry?.divisionDescription).toBeUndefined();
    expect(outcome.warnings.some((w) => w.includes("NIC-1987/2004"))).toBe(true);
  });

  it("preserves leading zeros in ROC registration number", () => {
    const [input] = parseInput("L85110KA1981PLC013115");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("VALID");
    expect(outcome.decoded?.rocRegistrationNumber).toBe("013115");
  });

  it("rejects 20-character and 22-character CINs with length error CIN-001", () => {
    const [shortInput] = parseInput("U72900KA2020PTC13456");
    const [longInput] = parseInput("U72900KA2020PTC1345678");

    expect(validateCIN(shortInput).errors.some((e) => e.code === "CIN-001")).toBe(true);
    expect(validateCIN(longInput).errors.some((e) => e.code === "CIN-001")).toBe(true);
  });

  it("flags invalid listing status character at position 1", () => {
    const [input] = parseInput("X72900KA2020PTC134567");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("INVALID");
    expect(outcome.errors.some((e) => e.code === "CIN-003" && e.position?.start === 1)).toBe(true);
    // Still decodes remaining valid segments
    expect(outcome.decoded?.state?.code).toBe("KA");
    expect(outcome.decoded?.incorporationYear).toBe(2020);
  });

  it("flags non-numeric industry code segment", () => {
    const [input] = parseInput("U72A00KA2020PTC134567");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("INVALID");
    expect(outcome.errors.some((e) => e.code === "CIN-004")).toBe(true);
  });

  it("flags unrecognised state code while decoding remaining valid segments", () => {
    const [input] = parseInput("U72900ZZ2020PTC134567");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("INVALID");
    expect(outcome.referenceStatus).toBe("UNRECOGNISED");
    expect(outcome.errors.some((e) => e.code === "CIN-006" && e.actualValue === "ZZ")).toBe(true);
    expect(outcome.decoded?.incorporationYear).toBe(2020);
    expect(outcome.decoded?.classification?.code).toBe("PTC");
  });

  it("recognises legacy state codes (TS, OR, UR, DD) as LEGACY with warnings", () => {
    const [input] = parseInput("U65999TS2018PTC123456");
    const outcome = validateCIN(input);

    expect(outcome.formatStatus).toBe("VALID");
    expect(outcome.referenceStatus).toBe("LEGACY");
    expect(outcome.decoded?.state?.legacy).toBe(true);
    expect(outcome.decoded?.state?.replacedBy).toBe("TG");
    expect(outcome.errors.some((e) => e.code === "CIN-007")).toBe(true);
  });

  it("flags unrecognised classification code without crashing", () => {
    const [input] = parseInput("U72900KA2020XYZ134567");
    const outcome = validateCIN(input);

    expect(outcome.referenceStatus).toBe("UNRECOGNISED");
    expect(outcome.decoded?.classification?.recognized).toBe(false);
    expect(outcome.errors.some((e) => e.code === "CIN-011")).toBe(true);
  });

  it("rejects internal whitespace and Unicode lookalike characters", () => {
    const [wsInput] = parseInput("U72900 KA2020PTC13456");
    expect(validateCIN(wsInput).errors.some((e) => e.code === "COM-001")).toBe(true);

    // Cyrillic У instead of Latin U
    const [unicodeInput] = parseInput("\u042372900KA2020PTC134567");
    expect(validateCIN(unicodeInput).errors.some((e) => e.code === "COM-002")).toBe(true);
  });
});

describe("LLPIN validation & decoding", () => {
  it("normalises hyphenated lowercase LLPIN and decodes explicitly null CIN fields", () => {
    const [input] = parseInput("aas-2513");
    const outcome = validateLLPIN(input);

    expect(outcome.formatStatus).toBe("VALID");
    expect(outcome.decoded).toMatchObject({
      normalizedIdentifier: "AAS2513",
      displayIdentifier: "AAS-2513",
      alphabeticPart: "AAS",
      numericPart: "2513",
      state: null,
      incorporationYear: null,
      industryCode: null,
      companyClassification: null,
    });
  });

  it("separates strict AAA-1234 profile from 7-character length-only mode", () => {
    const [input] = parseInput("AB12345");
    expect(validateLLPIN(input, { llpinMode: "STRICT_OBSERVED" }).formatStatus).toBe("INVALID");
    expect(validateLLPIN(input, { llpinMode: "LENGTH_ONLY" }).formatStatus).toBe("VALID");
    expect(validateLLPIN(input, { llpinMode: "LENGTH_ONLY" }).errors.some((e) => e.code === "LLP-004")).toBe(true);
  });
});
