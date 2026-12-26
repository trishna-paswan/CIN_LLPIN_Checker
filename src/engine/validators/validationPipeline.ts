import type { ValidationResult, ValidationSummary } from "@/types/result";
import type { ProcessingOptions } from "@/types/validation";
import { detectDuplicates } from "../input/detectDuplicates";
import { parseInput } from "../input/parseInput";
import { aggregateResults } from "../results/aggregateResults";
import { buildResult } from "../results/buildResult";

export interface PipelineOutput {
  results: ValidationResult[];
  summary: ValidationSummary;
}

/**
 * Pure end-to-end client-side validation pipeline.
 * Safe to invoke synchronously, in chunks, or inside a Web Worker.
 */
export function runValidationPipeline(
  rawInput: string,
  options?: Partial<ProcessingOptions>,
  strategyUsed: "SYNC" | "BATCH" | "WORKER" = "SYNC"
): PipelineOutput {
  const start =
    typeof performance !== "undefined" ? performance.now() : Date.now();

  const parsed = parseInput(rawInput);
  const validated = parsed.map((item) => buildResult(item, options));
  const withDuplicates = detectDuplicates(validated);

  const end =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  const processingTimeMs = Math.max(0, Math.round((end - start) * 100) / 100);

  return {
    results: withDuplicates,
    summary: aggregateResults(withDuplicates, processingTimeMs, strategyUsed),
  };
}
