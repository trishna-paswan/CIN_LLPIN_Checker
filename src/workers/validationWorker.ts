/// <reference lib="webworker" />

import { runValidationPipeline } from "@/engine/validators/validationPipeline";
import type { ProcessingOptions } from "@/types/validation";

interface WorkerRequest {
  requestId: number;
  rawInput: string;
  options: ProcessingOptions;
}

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const { requestId, rawInput, options } = event.data;
  try {
    const output = runValidationPipeline(rawInput, options, "WORKER");
    self.postMessage({ requestId, ok: true, output });
  } catch (err) {
    self.postMessage({
      requestId,
      ok: false,
      error: err instanceof Error ? err.message : "Worker validation failed.",
    });
  }
};
