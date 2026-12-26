import { ShieldCheck } from "lucide-react";

export function InputHelp() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] bg-[#F8FAFC]/70 px-4 py-3 text-xs text-[#64748B] sm:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span>
          <span className="font-medium text-[#334155]">CIN:</span>{" "}
          <code className="font-mono text-[11px] text-[#0B1F3A]">
            U72900KA2020PTC134567
          </code>
        </span>
        <span className="hidden text-[#CBD5E1] sm:inline">·</span>
        <span>
          <span className="font-medium text-[#334155]">LLPIN:</span>{" "}
          <code className="font-mono text-[11px] text-[#0B1F3A]">AAS-2513</code>
        </span>
        <span className="hidden text-[#CBD5E1] md:inline">·</span>
        <span className="hidden md:inline">
          Auto-detects mixed lists &amp; flags duplicates
        </span>
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-[#475569]">
        <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
        <span>Your data stays in your browser</span>
      </div>
    </div>
  );
}
