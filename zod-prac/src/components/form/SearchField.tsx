import React, { useState } from "react";
import { Search, X } from "lucide-react";
import { useDebounce } from "../../hooks/useDebounce";

interface SearchFieldProps {
  onSearch: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
  defaultValue?: string;
}

/**
 * Standalone debounced search input (NOT wired to RHF — typically used outside forms).
 *
 * @example
 * <SearchField onSearch={setQuery} placeholder="Search users…" />
 */
export const SearchField: React.FC<SearchFieldProps> = ({
  onSearch,
  placeholder = "Search…",
  debounceMs = 400,
  className = "",
  defaultValue = "",
}) => {
  const [value, setValue] = useState(defaultValue);
  const debounced = useDebounce(value, debounceMs);

  // Fire onSearch whenever debounced value changes
  React.useEffect(() => { onSearch(debounced); }, [debounced, onSearch]);

  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-offset-0"
      />
      {value && (
        <button
          type="button"
          onClick={() => setValue("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};
