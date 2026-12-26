export interface DatasetMetadata {
  dataset: string;
  version: string;
  sourceUrl: string;
  effectiveDate: string;
  lastReviewed: string;
  notes: string;
}

export interface StateCodeEntry {
  name: string;
  category: "STATE" | "UT";
  roc: string;
  notes?: string;
}

export interface LegacyCodeEntry {
  name: string;
  category: "STATE" | "UT";
  replacedBy: string;
  notes: string;
}

export interface CompanyTypeEntry {
  label: string;
  status: "DOCUMENTED" | "LEGACY" | "COMMUNITY_REPORTED";
  description: string;
}

export interface StatesDataset {
  metadata: DatasetMetadata;
  codes: Record<string, StateCodeEntry>;
}

export interface LegacyCodesDataset {
  metadata: DatasetMetadata;
  codes: Record<string, LegacyCodeEntry>;
}

export interface CompanyTypesDataset {
  metadata: DatasetMetadata;
  codes: Record<string, CompanyTypeEntry>;
}

export interface NicCodesDataset {
  metadata: DatasetMetadata;
  exactCodes: Record<string, string>;
  divisions: Record<string, string>;
}

export interface LlpinRulesDataset {
  metadata: DatasetMetadata;
  officialLengthRule: {
    length: number;
    allowDisplayHyphen: boolean;
    hyphenPosition: number;
    allowedCharacters: string;
  };
  strictObservedPattern: {
    name: string;
    regex: string;
    alphabeticPrefixLength: number;
    numericSequenceLength: number;
    description: string;
  };
  limitations: string;
}
