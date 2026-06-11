import { useState, useEffect } from "react";

/**
 * Delays updating `value` by `delay` ms — ideal for search inputs.
 *
 * @example
 * const debounced = useDebounce(searchTerm, 400);
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
