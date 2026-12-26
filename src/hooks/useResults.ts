"use client";

import { useMemo, useState } from "react";
import type { ValidationResult } from "@/types/result";

export type ResultFilter =
  | "ALL"
  | "VALID"
  | "INVALID"
  | "CIN"
  | "LLPIN"
  | "DUPLICATES"
  | "WARNINGS";

export function useResults(results: ValidationResult[]) {
  const [filter, setFilter] = useState<ResultFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [visibleCount, setVisibleCount] = useState(100);

  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toUpperCase();

    return results.filter((row) => {
      if (filter === "VALID" && row.formatStatus !== "VALID") return false;
      if (filter === "INVALID" && row.formatStatus === "VALID") return false;
      if (filter === "CIN" && row.identifierType !== "CIN") return false;
      if (filter === "LLPIN" && row.identifierType !== "LLPIN") return false;
      if (filter === "DUPLICATES" && !row.duplicate.isDuplicate) return false;
      if (filter === "WARNINGS" && row.warnings.length === 0) return false;

      if (query.length > 0) {
        const cin = row.decoded?.kind === "CIN" ? row.decoded : null;
        const haystack = [
          row.originalValue,
          row.normalizedValue,
          cin?.state?.name ?? "",
          cin?.state?.code ?? "",
          cin?.classification?.label ?? "",
          cin?.classification?.code ?? "",
          cin?.industry?.code ?? "",
          cin?.industry?.description ?? "",
        ]
          .join(" ")
          .toUpperCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }, [results, filter, searchQuery]);

  const visibleResults = useMemo(
    () => filteredResults.slice(0, visibleCount),
    [filteredResults, visibleCount]
  );

  const hasMore = filteredResults.length > visibleCount;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = (ids: string[]) => {
    setExpandedIds(new Set(ids));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const resetView = () => {
    setFilter("ALL");
    setSearchQuery("");
    setExpandedIds(new Set());
    setVisibleCount(100);
  };

  const loadMore = () => {
    setVisibleCount((prev) => prev + 200);
  };

  return {
    filter,
    setFilter: (next: ResultFilter) => {
      setFilter(next);
      setVisibleCount(100);
    },
    searchQuery,
    setSearchQuery: (next: string) => {
      setSearchQuery(next);
      setVisibleCount(100);
    },
    filteredResults,
    visibleResults,
    hasMore,
    loadMore,
    expandedIds,
    toggleExpand,
    expandAll,
    collapseAll,
    resetView,
  };
}
