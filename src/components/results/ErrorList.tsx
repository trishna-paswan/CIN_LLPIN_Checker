import { AlertCircle, AlertTriangle } from "lucide-react";
import type { ValidationError } from "@/types/validation";

interface ErrorListProps {
  errors: ValidationError[];
}

export function ErrorList({ errors }: ErrorListProps) {
  if (errors.length === 0) return null;

  return (
    <div className="space-y-2">
      <h4 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
        Validation findings ({errors.length})
      </h4>
      <ul className="space-y-2">
        {errors.map((err, index) => {
          const isError = err.severity === "ERROR";
          return (
            <li
              key={`${err.code}-${index}`}
              className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                isError
                  ? "border-[#FECACA] bg-[#FEF2F2]/80 text-[#7F1D1D]"
                  : "border-[#FDE68A] bg-[#FFFBEB]/90 text-[#78350F]"
              }`}
            >
              <div className="flex items-start gap-2.5">
                {isError ? (
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626]"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertTriangle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]"
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                        isError
                          ? "bg-[#FEE2E2] text-[#B91C1C]"
                          : "bg-[#FEF3C7] text-[#B45309]"
                      }`}
                    >
                      {err.code}
                    </span>
                    <span className="font-semibold text-[#0B1F3A]">{err.message}</span>
                  </div>

                  {(err.position || err.actualValue || err.expectedValue) && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 pt-0.5 text-[11px] text-[#475569]">
                      {err.position && (
                        <span>
                          Position:{" "}
                          <code className="font-mono font-medium text-[#0B1F3A]">
                            {err.position.start === err.position.end
                              ? err.position.start
                              : `${err.position.start}–${err.position.end}`}
                          </code>
                        </span>
                      )}
                      {err.actualValue && (
                        <span className="min-w-0 max-w-full break-all">
                          Actual:{" "}
                          <code className="font-mono font-medium text-[#0B1F3A]">
                            {err.actualValue.length > 80
                              ? `${err.actualValue.slice(0, 80)}… (${err.actualValue.length} chars)`
                              : err.actualValue}
                          </code>
                        </span>
                      )}
                      {err.expectedValue && (
                        <span>
                          Expected:{" "}
                          <span className="font-medium text-[#0B1F3A]">
                            {err.expectedValue}
                          </span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
