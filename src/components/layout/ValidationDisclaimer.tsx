import { Info, ShieldAlert } from "lucide-react";

export function ValidationDisclaimer() {
  return (
    <section
      id="disclaimer"
      aria-label="Validation methodology and disclaimer"
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col gap-5 md:flex-row md:gap-8">
        <div className="flex flex-1 items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Format validation vs. official MCA verification
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              This tool validates identifier structure, character rules, state/UT codes, incorporation year range, classification codes, and NIC-2008 references locally in your browser.{" "}
              <strong className="font-semibold text-[#0B1F3A]">
                A &ldquo;Valid&rdquo; format result does not confirm that a company or LLP exists, is active, or is registered with the Ministry of Corporate Affairs (MCA).
              </strong>{" "}
              Live MCA master-data verification is outside this release.
            </p>
          </div>
        </div>

        <div className="hidden w-px bg-[#E2E8F0] md:block" />

        <div className="flex flex-1 items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]">
            <Info className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              LLPIN decoding scope &amp; privacy guarantee
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Unlike a 21-character CIN, an LLPIN is assigned sequentially under the LLP Act, 2008 and does not encode state, incorporation year, or industry. All pasted data stays strictly in memory on your device — no identifiers are sent to FileSure servers, logged, or stored in URLs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
