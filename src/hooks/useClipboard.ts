"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { copyToClipboard } from "@/utils/clipboard";

export function useClipboard(resetDelayMs = 1800) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string, key = "default") => {
      const outcome = await copyToClipboard(text);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      if (outcome.ok) {
        setCopiedKey(key);
        setErrorMessage(null);
        timeoutRef.current = setTimeout(() => setCopiedKey(null), resetDelayMs);
      } else {
        setCopiedKey(null);
        setErrorMessage(outcome.error ?? "Failed to copy.");
        timeoutRef.current = setTimeout(() => setErrorMessage(null), resetDelayMs * 2);
      }
      return outcome;
    },
    [resetDelayMs]
  );

  return { copiedKey, errorMessage, copy };
}
