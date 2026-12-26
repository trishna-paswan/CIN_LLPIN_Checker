import type { ReactNode } from "react";

interface TooltipProps {
  text: string;
  children: ReactNode;
}

export function Tooltip({ text, children }: TooltipProps) {
  return (
    <span className="group relative inline-flex items-center">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-2 w-max max-w-[240px] -translate-x-1/2 rounded-lg bg-[#0B1F3A] px-2.5 py-1.5 text-[11px] leading-snug text-white opacity-0 shadow-md transition-opacity group-hover:visible group-hover:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}
