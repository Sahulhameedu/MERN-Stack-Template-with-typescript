import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./Button";

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  limitOptions?: number[];
}

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
  onLimitChange,
  limitOptions = [10, 20, 50, 100],
}) => {
  const from = Math.min((page - 1) * limit + 1, total);
  const to   = Math.min(page * limit, total);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3">
      <p className="text-sm text-slate-500">
        Showing <span className="font-medium text-slate-700">{from}–{to}</span> of{" "}
        <span className="font-medium text-slate-700">{total}</span> results
      </p>

      <div className="flex items-center gap-2">
        {onLimitChange && (
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-slate-500">Rows</span>
            <select
              value={limit}
              onChange={(e) => onLimitChange(Number(e.target.value))}
              className="h-8 rounded-md border border-slate-200 bg-white px-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {limitOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        )}

        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" onClick={() => onPageChange(page - 1)} disabled={page <= 1} aria-label="Previous page">
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {pages.map((p, i) => {
            const prev = pages[i - 1];
            return (
              <React.Fragment key={p}>
                {prev && p - prev > 1 && <span className="px-1 text-slate-400">…</span>}
                <Button
                  variant={p === page ? "primary" : "outline"}
                  size="sm"
                  onClick={() => onPageChange(p)}
                  aria-current={p === page ? "page" : undefined}
                  className="min-w-[2rem]"
                >
                  {p}
                </Button>
              </React.Fragment>
            );
          })}

          <Button variant="outline" size="icon" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} aria-label="Next page">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
