export interface CopyOutcome {
  ok: boolean;
  error?: string;
}

/**
 * Copies text using the async Clipboard API with a legacy textarea fallback
 * so copying works safely even in restricted or non-HTTPS contexts.
 */
export async function copyToClipboard(text: string): Promise<CopyOutcome> {
  if (!text) {
    return { ok: false, error: "Nothing to copy." };
  }

  try {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      await navigator.clipboard.writeText(text);
      return { ok: true };
    }
  } catch {
    // Fall through to legacy fallback
  }

  try {
    if (typeof document === "undefined") {
      return { ok: false, error: "Clipboard is unavailable in this environment." };
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textarea);
    return success
      ? { ok: true }
      : { ok: false, error: "Browser blocked clipboard copy." };
  } catch {
    return { ok: false, error: "Unable to access clipboard." };
  }
}
