"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { detectDuplicates } from "@/engine/input/detectDuplicates";
import { parseInput } from "@/engine/input/parseInput";
import { aggregateResults } from "@/engine/results/aggregateResults";
import { buildResult } from "@/engine/results/buildResult";
import { runValidationPipeline } from "@/engine/validators/validationPipeline";
import type { ValidationResult, ValidationSummary } from "@/types/result";
import type { ProcessingOptions } from "@/types/validation";
import { PROCESSING_THRESHOLDS } from "@/utils/constants";

interface UseValidationState {
  results: ValidationResult[];
  summary: ValidationSummary | null;
  isValidating: boolean;
  progress: number;
  error: string | null;
}

export function useValidation() {
  const [state, setState] = useState<UseValidationState>({
    results: [],
    summary: null,
    isValidating: false,
    progress: 0,
    error: null,
  });

  const activeRequestId = useRef(0);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const clearResults = useCallback(() => {
    activeRequestId.current += 1;
    setState({
      results: [],
      summary: null,
      isValidating: false,
      progress: 0,
      error: null,
    });
  }, []);

  const validate = useCallback(
    async (
      rawInput: string,
      options: ProcessingOptions = { llpinMode: "STRICT_OBSERVED" }
    ) => {
      const trimmed = rawInput.trim();
      if (!trimmed) {
        setState({
          results: [],
          summary: null,
          isValidating: false,
          progress: 0,
          error: "Please enter at least one CIN or LLPIN identifier to validate.",
        });
        return;
      }

      const requestId = ++activeRequestId.current;
      const estimatedLines = rawInput.split(/\r\n|\r|\n/).length;

      // Strategy 1: Synchronous validation for small lists (<= 100 lines)
      if (estimatedLines <= PROCESSING_THRESHOLDS.SYNC_MAX) {
        const output = runValidationPipeline(rawInput, options, "SYNC");
        if (requestId !== activeRequestId.current) return;
        setState({
          results: output.results,
          summary: output.summary,
          isValidating: false,
          progress: 100,
          error: null,
        });
        return;
      }

      setState((prev) => ({
        ...prev,
        isValidating: true,
        progress: 10,
        error: null,
      }));

      // Strategy 2: Web Worker for large lists (> 1,000 lines) with batch fallback
      if (
        estimatedLines > PROCESSING_THRESHOLDS.BATCH_MAX &&
        typeof Worker !== "undefined"
      ) {
        try {
          if (!workerRef.current) {
            workerRef.current = new Worker(
              new URL("../workers/validationWorker.ts", import.meta.url)
            );
          }

          const worker = workerRef.current;
          const workerOutput = await new Promise<{
            results: ValidationResult[];
            summary: ValidationSummary;
          }>((resolve, reject) => {
            const onMessage = (event: MessageEvent) => {
              if (event.data?.requestId !== requestId) return;
              worker.removeEventListener("message", onMessage);
              worker.removeEventListener("error", onError);
              if (event.data.ok) {
                resolve(event.data.output);
              } else {
                reject(new Error(event.data.error ?? "Validation worker error."));
              }
            };
            const onError = (err: ErrorEvent) => {
              worker.removeEventListener("message", onMessage);
              worker.removeEventListener("error", onError);
              reject(new Error(err.message || "Validation worker failed."));
            };
            worker.addEventListener("message", onMessage);
            worker.addEventListener("error", onError);
            worker.postMessage({ requestId, rawInput, options });
          });

          if (requestId !== activeRequestId.current) return;
          setState({
            results: workerOutput.results,
            summary: workerOutput.summary,
            isValidating: false,
            progress: 100,
            error: null,
          });
          return;
        } catch {
          // Gracefully fall back to non-blocking chunked batch processing
        }
      }

      // Strategy 3: Chunked batch processing yielding to browser paint between chunks
      const startTime = performance.now();
      const parsed = parseInput(rawInput);
      const total = parsed.length;
      const built: ValidationResult[] = new Array(total);
      const chunkSize = PROCESSING_THRESHOLDS.BATCH_CHUNK_SIZE;

      for (let i = 0; i < total; i += chunkSize) {
        if (requestId !== activeRequestId.current) return;
        const endIdx = Math.min(i + chunkSize, total);
        for (let j = i; j < endIdx; j += 1) {
          built[j] = buildResult(parsed[j], options);
        }
        const pct = Math.min(92, Math.round((endIdx / Math.max(total, 1)) * 90));
        setState((prev) => ({ ...prev, progress: pct }));
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      if (requestId !== activeRequestId.current) return;
      const withDuplicates = detectDuplicates(built);
      const elapsed = Math.max(0, Math.round((performance.now() - startTime) * 100) / 100);
      const summary = aggregateResults(withDuplicates, elapsed, "BATCH");

      setState({
        results: withDuplicates,
        summary,
        isValidating: false,
        progress: 100,
        error: null,
      });
    },
    []
  );

  return {
    ...state,
    validate,
    clearResults,
  };
}
