import Image from "next/image";
import { Lock } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 rounded-lg"
        >
          <Image
            src="/images/filesure-logo.svg"
            alt="FileSure logo"
            width={30}
            height={30}
            className="h-[30px] w-[30px] shrink-0"
            priority
          />
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-bold tracking-tight text-[#0B1F3A]">
              FileSure<span className="text-[#1D4ED8]">.in</span>
            </span>
            <span className="hidden rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium text-[#475569] sm:inline-block">
              CIN &amp; LLPIN Checker
            </span>
          </div>
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
            <a
              href="#validator"
              className="text-xs font-medium text-[#475569] transition-colors hover:text-[#0B1F3A]"
            >
              Validator
            </a>
            <a
              href="#disclaimer"
              className="text-xs font-medium text-[#475569] transition-colors hover:text-[#0B1F3A]"
            >
              Methodology
            </a>
          </nav>

          <div
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#334155]"
            title="All validation runs locally inside your browser. No identifiers are uploaded to any server."
          >
            <Lock className="h-3 w-3 text-[#047857]" aria-hidden="true" />
            <span>Client-side only</span>
          </div>
        </div>
      </div>
    </header>
  );
}
