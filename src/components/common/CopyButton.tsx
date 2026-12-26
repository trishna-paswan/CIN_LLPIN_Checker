"use client";

import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  onClick: () => void;
  copied: boolean;
  label?: string;
  copiedLabel?: string;
  variant?: "icon" | "secondary" | "ghost";
  title?: string;
  className?: string;
}

export function CopyButton({
  onClick,
  copied,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "secondary",
  title,
  className = "",
}: CopyButtonProps) {
  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        title={title ?? label}
        aria-label={copied ? copiedLabel : label}
        className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 ${
          copied
            ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
            : "border-transparent bg-transparent text-[#64748B] hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
        } ${className}`}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    );
  }

  const styles =
    variant === "ghost"
      ? copied
        ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
        : "border-transparent bg-transparent text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0B1F3A]"
      : copied
        ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
        : "border-[#E2E8F0] bg-white text-[#0B1F3A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title={title ?? label}
      className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 ${styles} ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
