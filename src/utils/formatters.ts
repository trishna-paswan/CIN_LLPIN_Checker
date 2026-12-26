import type { ValidationResult } from "@/types/result";

export function formatResultForClipboard(result: ValidationResult): string {
  const parts: string[] = [
    `Line ${result.lineNumber} | ${result.originalValue}`,
    `Normalised: ${result.normalizedValue}`,
    `Type: ${result.identifierType}`,
    `Format Status: ${result.formatStatus}`,
    `Reference Status: ${result.referenceStatus}`,
  ];

  if (result.decoded?.kind === "CIN") {
    const d = result.decoded;
    if (d.listingStatus) {
      parts.push(`Listing: ${d.listingStatus.label} (${d.listingStatus.code})`);
    }
    if (d.state) {
      const stateSuffix = d.state.legacy ? ` [Legacy -> ${d.state.replacedBy}]` : "";
      parts.push(`State/UT: ${d.state.name ?? "Unrecognised"} (${d.state.code})${stateSuffix}`);
    }
    if (d.incorporationYear) {
      parts.push(`Incorporation Year: ${d.incorporationYear}`);
    }
    if (d.classification) {
      parts.push(
        `Classification: ${d.classification.label ?? "Unrecognised"} (${d.classification.code})`
      );
    }
    if (d.industry) {
      const nicDesc =
        d.industry.description ??
        (d.industry.divisionDescription
          ? `Division ${d.industry.divisionCode}: ${d.industry.divisionDescription}`
          : "Unrecognised");
      parts.push(`NIC Code: ${d.industry.code} — ${nicDesc}`);
    }
    if (d.rocRegistrationNumber) {
      parts.push(`ROC Reg No.: ${d.rocRegistrationNumber}`);
    }
  } else if (result.decoded?.kind === "LLPIN") {
    parts.push(`Display LLPIN: ${result.decoded.displayIdentifier}`);
    parts.push(
      `Note: LLPIN does not encode state, incorporation year, industry, or classification.`
    );
  }

  if (result.duplicate.isDuplicate) {
    parts.push(
      `Duplicate: Yes (first seen on line ${result.duplicate.firstOccurrenceLine})`
    );
  }

  const errorMsgs = result.errors
    .filter((e) => e.severity === "ERROR")
    .map((e) => `${e.code}: ${e.message}`);
  if (errorMsgs.length > 0) {
    parts.push(`Errors: ${errorMsgs.join("; ")}`);
  }

  return parts.join("\n");
}

export function formatAllResultsForClipboard(results: ValidationResult[]): string {
  const header = [
    "Line",
    "Identifier",
    "Type",
    "Format",
    "Reference",
    "Listing",
    "State",
    "Year",
    "Classification",
    "Duplicate",
    "Issues",
  ].join("\t");

  const lines = results.map((r) => {
    const cin = r.decoded?.kind === "CIN" ? r.decoded : null;
    const issues = r.errors
      .filter((e) => e.severity === "ERROR")
      .map((e) => `${e.code}: ${e.message}`)
      .join(" | ");

    return [
      r.lineNumber,
      r.normalizedValue,
      r.identifierType,
      r.formatStatus,
      r.referenceStatus,
      cin?.listingStatus?.label ?? "—",
      cin?.state?.name ?? cin?.state?.code ?? "—",
      cin?.incorporationYear ?? "—",
      cin?.classification?.label ?? cin?.classification?.code ?? "—",
      r.duplicate.isDuplicate ? `Line ${r.duplicate.firstOccurrenceLine}` : "No",
      issues || "None",
    ].join("\t");
  });

  return [header, ...lines].join("\n");
}

export function countInputMetrics(raw: string): {
  characters: number;
  lines: number;
  nonEmptyLines: number;
} {
  const characters = raw.length;
  if (raw.length === 0) {
    return { characters: 0, lines: 0, nonEmptyLines: 0 };
  }
  const split = raw.split(/\r\n|\r|\n/);
  let nonEmptyLines = 0;
  for (const line of split) {
    if (line.trim().length > 0) nonEmptyLines += 1;
  }
  return {
    characters,
    lines: split.length,
    nonEmptyLines,
  };
}
