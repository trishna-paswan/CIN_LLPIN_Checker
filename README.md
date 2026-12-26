# FileSure.in — CIN & LLPIN Checker

Client-side bulk validator, decoder, and CSV exporter for Indian **Corporate Identification Numbers (CIN)** and **Limited Liability Partnership Identification Numbers (LLPIN)**.

## Features

- **100% client-side validation** — identifiers never leave the browser.
- **Automatic detection** — accepts mixed CIN, LLPIN, lowercase, hyphenated, and malformed entries in one batch.
- **Segmented CIN decoding** — listing status, 5-digit NIC-2008 / legacy reference, state/UT & legacy codes (`TS`→`TG`, `OR`→`OD`, `UR`→`UT`, `DD`/`DN`, etc.), incorporation year, classification, and leading-zero-preserving ROC registration number.
- **Separated LLPIN rules** — distinguishes the official 7-character alphanumeric rule from the observed `AAA-1234` pattern and explicitly explains that state, year, and industry are not encoded.
- **Duplicate auditing** — preserves every occurrence after normalisation and flags duplicates with their first-occurrence line number.
- **Large-list support** — synchronous (`≤100`), chunked batch (`101–1,000`), and Web Worker (`>1,000`) execution strategies.
- **Formula-safe CSV export** — UTF-8 CSV with spreadsheet formula-injection neutralisation and leading-zero preservation.
- **Responsive legal-tech UI** — desktop data table with expandable segment anatomy + mobile collapsible stacked cards.

## Commands

```bash
npm install
npm run dev       # Start local development server
npm test          # Run Vitest unit & integration tests
npm run build     # Production Next.js build
npm run start     # Serve production build
```

## Reference Datasets

All dictionaries live independently under `src/data/` with version metadata (`v2026.1`):

- `states.json` — active state/UT and ROC sub-jurisdiction codes
- `legacy-codes.json` — historical/merged state/UT codes
- `company-types.json` — documented, legacy, and community-reported CIN classifications
- `nic-codes.json` — selected exact 5-digit NIC codes + complete 2-digit NIC-2008 divisions
- `llpin-rules.json` — statutory 7-character rule and observed `AAA-1234` profile

> **Disclaimer:** Format validation confirms structural syntax and local dictionary lookups only. It does not query live MCA master data to verify entity existence or active status.
