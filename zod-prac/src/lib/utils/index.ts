import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes safely, resolving conflicts (e.g. p-2 + p-4 → p-4).
 *
 * @example
 * cn("px-3 py-2", isActive && "bg-indigo-500", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Capitalises the first letter of a string.
 * @example capitalize("hello world") → "Hello world"
 */
export function capitalize(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Converts camelCase or snake_case to a human-readable label.
 * @example toLabel("firstName") → "First Name"
 * @example toLabel("first_name") → "First Name"
 */
export function toLabel(str: string): string {
  return str
    .replace(/_/g, " ")
    .replace(/([A-Z])/g, " $1")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Truncates a string to a max length, adding an ellipsis if needed.
 * @example truncate("Hello World", 8) → "Hello Wo..."
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + "...";
}

/**
 * Generates initials from a full name (up to 2 letters).
 * @example getInitials("Alice Kim") → "AK"
 * @example getInitials("Bob")       → "B"
 */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Converts a string to a URL-friendly slug.
 * @example slugify("Hello World!") → "hello-world"
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ─── Number Utilities ─────────────────────────────────────────────────────────

/**
 * Formats a number as a localised currency string.
 * @example formatCurrency(1234.5)           → "₹1,234.50"  (in India)
 * @example formatCurrency(1234.5, "USD", "en-US") → "$1,234.50"
 */
export function formatCurrency(
  value: number,
  currency = "INR",
  locale = "en-IN",
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}

/**
 * Formats a large number with k / M / B suffixes.
 * @example formatCompactNumber(1500)    → "1.5k"
 * @example formatCompactNumber(2000000) → "2M"
 */
export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Clamps a number between a min and max.
 * @example clamp(15, 0, 10) → 10
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Converts bytes to a human-readable file size string.
 * @example formatBytes(1536) → "1.5 KB"
 */
export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
}

// ─── Date Utilities ───────────────────────────────────────────────────────────

/**
 * Formats a date as "DD MMM YYYY".
 * @example formatDate("2024-03-15") → "15 Mar 2024"
 */
export function formatDate(
  date: string | Date,
  locale = "en-IN",
  options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  },
): string {
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}

/**
 * Formats a date as a time string.
 * @example formatTime("2024-03-15T14:30:00") → "2:30 PM"
 */
export function formatTime(date: string | Date, locale = "en-IN"): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
}

/**
 * Returns a relative time string (e.g. "3 minutes ago", "in 2 days").
 * @example timeAgo(new Date(Date.now() - 60000)) → "1 minute ago"
 */
export function timeAgo(date: string | Date): string {
  const diff = (new Date(date).getTime() - Date.now()) / 1000; // seconds, negative = past
  const abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  if (abs < 60) return rtf.format(Math.round(diff), "second");
  if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
  if (abs < 604800) return rtf.format(Math.round(diff / 86400), "day");
  if (abs < 2592000) return rtf.format(Math.round(diff / 604800), "week");
  if (abs < 31536000) return rtf.format(Math.round(diff / 2592000), "month");
  return rtf.format(Math.round(diff / 31536000), "year");
}

/**
 * Returns today's date as an ISO string "YYYY-MM-DD" (useful for date input max/min).
 */
export function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Checks if a date string or Date object is in the past.
 */
export function isPast(date: string | Date): boolean {
  return new Date(date).getTime() < Date.now();
}

/**
 * Groups an array of objects by a key.
 * @example groupBy([{role:"admin",...},{role:"viewer",...}], "role")
 *          → { admin: [...], viewer: [...] }
 */
export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
  return arr.reduce<Record<string, T[]>>((acc, item) => {
    const group = String(item[key]);
    (acc[group] ??= []).push(item);
    return acc;
  }, {});
}

/**
 * Returns unique items from an array (primitives or by object key).
 * @example uniqueBy([{id:1},{id:1},{id:2}], "id") → [{id:1},{id:2}]
 */
export function uniqueBy<T>(arr: T[], key: keyof T): T[] {
  const seen = new Set();
  return arr.filter((item) => {
    const k = item[key];
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * Sorts an array of objects by a key, ascending or descending.
 * @example sortBy(users, "name", "asc")
 */
export function sortBy<T>(
  arr: T[],
  key: keyof T,
  dir: "asc" | "desc" = "asc",
): T[] {
  return [...arr].sort((a, b) => {
    const av = a[key],
      bv = b[key];
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return dir === "asc" ? cmp : -cmp;
  });
}

/**
 * Splits an array into chunks of a given size.
 * @example chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]]
 */
export function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size)
    result.push(arr.slice(i, i + size));
  return result;
}

/**
 * Removes keys with null or undefined values from an object.
 * @example omitNullish({ a: 1, b: null, c: undefined }) → { a: 1 }
 */
export function omitNullish<T extends Record<string, unknown>>(
  obj: T,
): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== null && v !== undefined),
  ) as Partial<T>;
}

/**
 * Picks specific keys from an object.
 * @example pick({ a:1, b:2, c:3 }, ["a","c"]) → { a:1, c:3 }
 */
export function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: K[],
): Pick<T, K> {
  return Object.fromEntries(keys.map((k) => [k, obj[k]])) as Pick<T, K>;
}

/**
 * Omits specific keys from an object.
 * @example omit({ a:1, b:2, c:3 }, ["b"]) → { a:1, c:3 }
 */
export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[],
): Omit<T, K> {
  const set = new Set<string>(keys as string[]);
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => !set.has(k)),
  ) as Omit<T, K>;
}

/**
 * Returns a promise that resolves after `ms` milliseconds. Useful in async flows.
 * @example await sleep(500);
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generates a short random ID (not cryptographically secure).
 * @example randomId() → "k7x2mq"
 */
export function randomId(length = 6): string {
  return Math.random()
    .toString(36)
    .slice(2, 2 + length);
}

/**
 * Deep-clones a plain JSON-serialisable object.
 * For complex objects with dates/functions, use structuredClone instead.
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Returns true if the value is null, undefined, empty string, or empty array/object.
 */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}

/**
 * Copies text to the clipboard. Returns true on success.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
