import type { ValidationResult } from "@/types/result";

/**
 * Prevents spreadsheet formula injection (CSV Injection / CWE-1236)
 * by prefixing cells beginning with =, +, -, @, tab, or CR with a single quote.
 */
export function sanitizeCsvCell(raw: string): string {
  if (raw.length === 0) return "";
  const firstChar = raw[0];
  const needsFormulaGuard =
    firstChar === "=" ||
    firstChar === "+" ||
    firstChar === "-" ||
    firstChar === "@" ||
    firstChar === "\t" ||
    firstChar === "\r";

  const safe = needsFormulaGuard ? `'${raw}` : raw;
  const escaped = safe.replace(/"/g, '""');
  if (/[",\r\n]/.test(escaped)) {
    return `"${escaped}"`;
  }
  return escaped;
}

/**
 * Wraps numeric identifier strings with leading zeros so Excel preserves them as text
 * only when needed (actually quoted plain string with text-safe leading quote for ROC
 * numbers starting with 0 if desired; here we preserve raw exact digits inside CSV quotes).
 */
export function preserveTextDigits(value: string): string {
  if (!value) return "";
  return `"${value.replace(/"/g, '""')}"`;
}

export const CSV_HEADERS = [
  "Input Line",
  "Original Identifier",
  "Normalised Identifier",
  "Identifier Type",
  "Format Status",
  "Reference Status",
  "Listing Status",
  "Industry Code",
  "Industry Description",
  "State Code",
  "State Name",
  "Incorporation Year",
  "Classification Code",
  "Classification",
  "ROC Number",
  "Duplicate",
  "First Occurrence Line",
  "Errors",
  "Warnings",
] as const;

export function buildCsvContent(results: ValidationResult[]): string {
  const rows: string[] = [CSV_HEADERS.map((h) => sanitizeCsvCell(h)).join(",")];

  for (const r of results) {
    const cin = r.decoded?.kind === "CIN" ? r.decoded : null;

    const listingLabel = cin?.listingStatus
      ? `${cin.listingStatus.code} (${cin.listingStatus.label})`
      : "";
    const industryCode = cin?.industry?.code ?? "";
    const industryDescription = cin?.industry?.description
      ? cin.industry.description
      : cin?.industry?.divisionDescription
        ? `Division ${cin.industry.divisionCode}: ${cin.industry.divisionDescription}`
        : "";
    const stateCode = cin?.state?.code ?? "";
    const stateName = cin?.state?.name
      ? cin.state.legacy
        ? `${cin.state.name} (Legacy -> ${cin.state.replacedBy})`
        : cin.state.name
      : "";
    const incorporationYear = cin?.incorporationYear
      ? String(cin.incorporationYear)
      : "";
    const classificationCode = cin?.classification?.code ?? "";
    const classificationLabel = cin?.classification?.label ?? "";
    const rocNumber = cin?.rocRegistrationNumber ?? "";

    const errorMessages = r.errors
      .filter((e) => e.severity === "ERROR")
      .map((e) => `[${e.code}] ${e.message}`)
      .join(" | ");
    const warningMessages = [
      ...r.warnings,
      "MCA master data not checked (client-side format validation only)",
    ].join(" | ");

    const cells = [
      sanitizeCsvCell(String(r.lineNumber)),
      sanitizeCsvCell(r.originalValue),
      sanitizeCsvCell(r.normalizedValue),
      sanitizeCsvCell(r.identifierType),
      sanitizeCsvCell(r.formatStatus),
      sanitizeCsvCell(r.referenceStatus),
      sanitizeCsvCell(listingLabel),
      industryCode ? preserveTextDigits(industryCode) : "",
      sanitizeCsvCell(industryDescription),
      sanitizeCsvCell(stateCode),
      sanitizeCsvCell(stateName),
      sanitizeCsvCell(incorporationYear),
      sanitizeCsvCell(classificationCode),
      sanitizeCsvCell(classificationLabel),
      rocNumber ? preserveTextDigits(rocNumber) : "",
      sanitizeCsvCell(r.duplicate.isDuplicate ? "Yes" : "No"),
      sanitizeCsvCell(
        r.duplicate.isDuplicate && r.duplicate.firstOccurrenceLine
          ? String(r.duplicate.firstOccurrenceLine)
          : ""
      ),
      sanitizeCsvCell(errorMessages || "None"),
      sanitizeCsvCell(warningMessages),
    ];

    rows.push(cells.join(","));
  }

  return `\uFEFF${rows.join("\r\n")}`;
}

export function getExportFilename(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `filesure-validation-${year}-${month}-${day}.csv`;
}

export function downloadCsv(results: ValidationResult[]): {
  ok: boolean;
  filename?: string;
  error?: string;
} {
  try {
    const csv = buildCsvContent(results);
    const filename = getExportFilename();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.setAttribute("download", filename);
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return { ok: true, filename };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : "Unable to generate CSV file in this browser.",
    };
  }
}
