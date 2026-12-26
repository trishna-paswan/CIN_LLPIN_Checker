import companyTypesJson from "@/data/company-types.json";
import type { CompanyTypesDataset } from "@/types/referenceData";

const companyTypesData = companyTypesJson as CompanyTypesDataset;

export interface ClassificationDecodeResult {
  code: string;
  label?: string;
  description?: string;
  status?: "DOCUMENTED" | "LEGACY" | "COMMUNITY_REPORTED";
  recognized: boolean;
}

export function decodeClassification(code: string): ClassificationDecodeResult {
  const entry = companyTypesData.codes[code];
  if (!entry) {
    return {
      code,
      recognized: false,
    };
  }

  return {
    code,
    label: entry.label,
    description: entry.description,
    status: entry.status,
    recognized: true,
  };
}
