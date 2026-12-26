import type { FormatStatus, IdentifierType, ReferenceStatus } from "@/types/identifier";

interface StatusBadgeProps {
  formatStatus: FormatStatus;
  referenceStatus?: ReferenceStatus;
  compact?: boolean;
}

export function StatusBadge({ formatStatus, compact = false }: StatusBadgeProps) {
  const padding = compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs";

  if (formatStatus === "VALID") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-md border border-[#A7F3D0] bg-[#ECFDF5] font-medium text-[#047857] ${padding}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
        Valid
      </span>
    );
  }

  if (formatStatus === "INVALID") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] font-medium text-[#B91C1C] ${padding}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" aria-hidden="true" />
        Invalid
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-[#F1F5F9] font-medium text-[#475569] ${padding}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#64748B]" aria-hidden="true" />
      Unknown
    </span>
  );
}

export function EntityTypeBadge({ type }: { type: IdentifierType }) {
  if (type === "CIN") {
    return (
      <span className="inline-flex items-center rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-[#0B1F3A]">
        CIN
      </span>
    );
  }

  if (type === "LLPIN") {
    return (
      <span className="inline-flex items-center rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-[#1E40AF]">
        LLPIN
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F1F5F9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#64748B]">
      Unknown
    </span>
  );
}

export function ReferenceBadge({ status }: { status: ReferenceStatus }) {
  if (status === "LEGACY") {
    return (
      <span className="inline-flex items-center rounded border border-[#FDE68A] bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-[#B45309]">
        Legacy code
      </span>
    );
  }

  if (status === "UNRECOGNISED") {
    return (
      <span className="inline-flex items-center rounded border border-[#FECACA] bg-[#FEF2F2] px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-[#B91C1C]">
        Unrecognised ref
      </span>
    );
  }

  if (status === "RECOGNISED") {
    return (
      <span className="inline-flex items-center rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-medium text-[#475569]">
        Ref matched
      </span>
    );
  }

  return null;
}

export function DuplicateBadge({ firstLine }: { firstLine?: number }) {
  return (
    <span className="inline-flex items-center rounded border border-[#FDE68A] bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-medium text-[#B45309]">
      {firstLine ? `Duplicate · L${firstLine}` : "Duplicate"}
    </span>
  );
}
