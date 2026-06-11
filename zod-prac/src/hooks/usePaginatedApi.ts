import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../lib/axios";
import { PaginatedResponse, PaginationState, SortState, ApiError } from "../types";

interface UsePaginatedApiOptions {
  url: string;
  initialPage?: number;
  initialLimit?: number;
  params?: Record<string, unknown>;
  enabled?: boolean;
}

interface UsePaginatedApiReturn<T> {
  data: T[];
  total: number;
  totalPages: number;
  loading: boolean;
  error: ApiError | null;
  pagination: PaginationState;
  sort: SortState | null;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setSort: (sort: SortState) => void;
  refetch: () => void;
}

/**
 * Hook for paginated, sortable API lists.
 *
 * @example
 * const { data, loading, pagination, setPage } = usePaginatedApi<User>({ url: "/users" });
 */
export function usePaginatedApi<T = unknown>({
  url,
  initialPage = 1,
  initialLimit = 10,
  params = {},
  enabled = true,
}: UsePaginatedApiOptions): UsePaginatedApiReturn<T> {
  const [data, setData] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [pagination, setPagination] = useState<PaginationState>({ page: initialPage, limit: initialLimit });
  const [sort, setSort] = useState<SortState | null>(null);
  const [tick, setTick] = useState(0);

  const fetch = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get<PaginatedResponse<T>>(url, {
        params: {
          page: pagination.page,
          limit: pagination.limit,
          ...(sort ? { sortBy: sort.key, sortDir: sort.direction } : {}),
          ...params,
        },
      });
      const d = response.data;
      setData(d.data);
      setTotal(d.total);
      setTotalPages(d.totalPages);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: ApiError; status?: number }; message?: string };
      setError({
        message: axiosErr?.response?.data?.message ?? axiosErr?.message ?? "Failed to fetch",
        statusCode: axiosErr?.response?.status ?? 500,
      });
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, pagination.page, pagination.limit, sort, enabled, tick, JSON.stringify(params)]);

  useEffect(() => { fetch(); }, [fetch]);

  return {
    data,
    total,
    totalPages,
    loading,
    error,
    pagination,
    sort,
    setPage: (page) => setPagination((p) => ({ ...p, page })),
    setLimit: (limit) => setPagination({ page: 1, limit }),
    setSort,
    refetch: () => setTick((t) => t + 1),
  };
}
