import { describe, expect, it } from "vitest";
import { runValidationPipeline } from "@/engine/validators/validationPipeline";
import { buildCsvContent, sanitizeCsvCell } from "@/utils/csvExporter";

describe("End-to-end validation pipeline & CSV safeguards", () => {
  it("processes mixed lists independently and flags duplicates after normalisation", () => {
    const batch = [
      "u72900ka2020ptc134567",
      "U72900KA2020PTC134567",
      "  U72900KA2020PTC134567  ",
      "AAS-2513",
      "NOT-VALID",
      "U72900ZZ2020PTC134567",
    ].join("\n");

    const { results, summary } = runValidationPipeline(batch);

    expect(results).toHaveLength(6);
    expect(summary.total).toBe(6);
    expect(summary.duplicateOccurrences).toBe(2);
    expect(summary.uniqueIdentifiers).toBe(4);
    expect(results[0].duplicate.isDuplicate).toBe(false);
    expect(results[0].duplicate.occurrenceCount).toBe(3);
    expect(results[1].duplicate).toEqual({
      isDuplicate: true,
      firstOccurrenceLine: 1,
      occurrenceCount: 3,
    });
    expect(results[2].duplicate.isDuplicate).toBe(true);
    expect(results[3].identifierType).toBe("LLPIN");
    expect(results[3].formatStatus).toBe("VALID");
    expect(results[4].identifierType).toBe("UNKNOWN");
    expect(results[5].formatStatus).toBe("INVALID");
  });

  it("handles 2,000 identifiers accurately without failing", () => {
    const lines = Array.from({ length: 2000 }, (_, i) =>
      i % 2 === 0
        ? `U72900KA2020PTC${String(i).padStart(6, "0")}`
        : `AAA-${String(i % 10000).padStart(4, "0")}`
    ).join("\n");

    const { results, summary } = runValidationPipeline(lines);
    expect(results).toHaveLength(2000);
    expect(summary.valid).toBe(2000);
    expect(summary.cinCount).toBe(1000);
    expect(summary.llpinCount).toBe(1000);
  });

  it("isolates extremely long single-line garbage input safely", () => {
    const longLine = "X".repeat(500);
    const { results, summary } = runValidationPipeline(`L17110MH1973PLC019786\n${longLine}\nAAA-1234`);
    expect(results).toHaveLength(3);
    expect(summary.valid).toBe(2);
    expect(summary.unknown).toBe(1);
    expect(results[1].identifierType).toBe("UNKNOWN");
  });

  it("neutralises spreadsheet formula injection in CSV export and preserves leading zeros", () => {
    expect(sanitizeCsvCell("=CMD|' /C calc'!A0")).toBe("'=CMD|' /C calc'!A0");
    expect(sanitizeCsvCell("+SUM(A1:A2)")).toBe("'+SUM(A1:A2)");
    expect(sanitizeCsvCell("-1+1")).toBe("'-1+1");
    expect(sanitizeCsvCell("@HYPERLINK")).toBe("'@HYPERLINK");

    const { results } = runValidationPipeline(
      "L85110KA1981PLC013115\n=1+1\nAAS-2513"
    );
    const csv = buildCsvContent(results);

    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv).toContain('"013115"');
    expect(csv).toContain("'=1+1");
    expect(csv).toContain("AAS2513");
  });
});
