import Image from "next/image";
import { DATASET_REVIEWED_DATE, DATASET_VERSION } from "@/utils/constants";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <Image
                src="/images/filesure-logo.svg"
                alt="FileSure"
                width={20}
                height={20}
                className="h-5 w-5"
              />
              <span className="text-sm font-semibold text-[#0B1F3A]">
                FileSure<span className="text-[#1D4ED8]">.in</span>
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-xs text-[#64748B]">
                Corporate Compliance Utilities
              </span>
            </div>
            <p className="text-xs text-[#64748B]">
              Built for Chartered Accountants, Company Secretaries, legal counsel, and compliance teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#64748B]">
            <span>
              Reference tables:{" "}
              <span className="font-mono font-medium text-[#334155]">
                v{DATASET_VERSION}
              </span>{" "}
              (reviewed {DATASET_REVIEWED_DATE})
            </span>
            <span className="hidden text-[#CBD5E1] sm:inline">|</span>
            <span>Zero server upload</span>
            <span className="hidden text-[#CBD5E1] sm:inline">|</span>
            <span>© {new Date().getFullYear()} FileSure.in</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
