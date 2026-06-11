import React from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import { TableColumn, SortState } from "../../types";
import { Spinner } from "./Spinner";

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  sort?: SortState | null;
  onSort?: (sort: SortState) => void;
  rowKey: (row: T) => string | number;
  onRowClick?: (row: T) => void;
}

function SortIcon({ column, sort }: { column: string; sort?: SortState | null }) {
  if (sort?.key !== column) return <ChevronsUpDown className="h-3.5 w-3.5 text-slate-400" />;
  return sort.direction === "asc"
    ? <ChevronUp   className="h-3.5 w-3.5 text-indigo-500" />
    : <ChevronDown className="h-3.5 w-3.5 text-indigo-500" />;
}

export function Table<T>({
  columns, data, loading, emptyMessage = "No results found.", sort, onSort, rowKey, onRowClick,
}: TableProps<T>) {
  const handleSort = (key: string) => {
    if (!onSort) return;
    onSort({ key, direction: sort?.key === key && sort.direction === "asc" ? "desc" : "asc" });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  style={col.width ? { width: col.width } : undefined}
                  className={`px-4 py-3 text-left font-semibold text-slate-700 ${col.sortable ? "cursor-pointer select-none hover:bg-slate-100" : ""}`}
                  onClick={col.sortable ? () => handleSort(String(col.key)) : undefined}
                >
                  <div className="flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && <SortIcon column={String(col.key)} sort={sort} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center">
                  <Spinner />
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center text-slate-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`border-b border-slate-100 transition-colors last:border-0 ${onRowClick ? "cursor-pointer hover:bg-slate-50" : ""}`}
                >
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-4 py-3 text-slate-700">
                      {col.render
                        ? col.render(row)
                        : String((row as Record<string, unknown>)[String(col.key)] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
