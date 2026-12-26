interface TotalCountProps {
  label: string;
  value: number;
  subtext: string;
  accent?: "navy" | "green" | "red" | "blue";
  onClick?: () => void;
  active?: boolean;
}

const ACCENT_MAP = {
  navy: {
    bar: "bg-[#0B1F3A]",
    value: "text-[#0B1F3A]",
    ring: "ring-[#0B1F3A]/15 border-[#94A3B8]",
  },
  green: {
    bar: "bg-[#10B981]",
    value: "text-[#047857]",
    ring: "ring-[#10B981]/20 border-[#A7F3D0]",
  },
  red: {
    bar: "bg-[#EF4444]",
    value: "text-[#B91C1C]",
    ring: "ring-[#EF4444]/20 border-[#FECACA]",
  },
  blue: {
    bar: "bg-[#1D4ED8]",
    value: "text-[#1E40AF]",
    ring: "ring-[#1D4ED8]/20 border-[#BFDBFE]",
  },
} as const;

export function TotalCount({
  label,
  value,
  subtext,
  accent = "navy",
  onClick,
  active = false,
}: TotalCountProps) {
  const styles = ACCENT_MAP[accent];
  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`card-surface relative flex flex-col items-start overflow-hidden rounded-xl p-4 text-left transition-all sm:p-5 ${
        onClick ? "cursor-pointer hover:border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25" : ""
      } ${active ? `ring-2 ${styles.ring}` : ""}`}
    >
      <span
        className={`absolute left-0 top-0 h-full w-[3px] ${styles.bar}`}
        aria-hidden="true"
      />
      <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
        {label}
      </span>
      <span
        className={`mt-2 text-2xl font-bold tracking-tight tabular-nums sm:text-[30px] ${styles.value}`}
      >
        {value.toLocaleString("en-IN")}
      </span>
      <span className="mt-1 text-xs text-[#64748B]">{subtext}</span>
    </Wrapper>
  );
}
