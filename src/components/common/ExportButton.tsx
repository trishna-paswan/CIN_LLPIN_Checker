"use client";

import { Check, Download } from "lucide-react";

interface ExportButtonProps {
  onClick: () => void;
  disabled?: boolean;
  exported?: boolean;
  label?: string;
}

export function ExportButton({
  onClick,
  disabled = false,
  exported = false,
  label = "Download CSV",
}: ExportButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 disabled:cursor-not-allowed disabled:opacity-50 ${
        exported
          ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
          : "border-[#0B1F3A] bg-[#0B1F3A] text-white hover:bg-[#132F54]"
      }`}
    >
      {exported ? (
        <>
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>CSV Downloaded</span>
        </>
      ) : (
        <>
          <Download className="h-3.5 w-3.5 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
