import { describe, expect, it } from "vitest";
import { detectIdentifier } from "@/engine/input/detectIdentifier";
import { normalizeInput } from "@/engine/input/normalizeInput";
import { parseInput } from "@/engine/input/parseInput";

describe("Input normalization & parsing", () => {
  it("trims whitespace and uppercases identifiers while preserving original line numbers", () => {
    const raw = "\n  u72900ka2020ptc134567  \r\n\r\n   aas-2513 \n";
    const parsed = parseInput(raw);

    expect(parsed).toHaveLength(2);
    expect(parsed[0]).toMatchObject({
      lineNumber: 2,
      originalValue: "u72900ka2020ptc134567",
      normalizedValue: "U72900KA2020PTC134567",
      identifierType: "CIN",
      hasInternalWhitespace: false,
    });
    expect(parsed[1]).toMatchObject({
      lineNumber: 4,
      originalValue: "aas-2513",
      normalizedValue: "AAS2513",
      identifierType: "LLPIN",
      hasInternalWhitespace: false,
    });
  });

  it("flags internal spaces and tabs without stripping them", () => {
    const token = normalizeInput("U72900 KA2020PTC134567");
    expect(token.hasInternalWhitespace).toBe(true);
    expect(token.normalized).toBe("U72900 KA2020PTC134567");
  });

  it("detects near-CIN length as probable CIN candidate rather than UNKNOWN", () => {
    expect(detectIdentifier("U72900KA2020PTC13456").type).toBe("CIN");
    expect(detectIdentifier("U72900KA2020PTC1345678").type).toBe("CIN");
    expect(detectIdentifier("RANDOM_TEXT_HERE").type).toBe("UNKNOWN");
  });
});
