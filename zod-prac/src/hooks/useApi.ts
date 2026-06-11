import { useState, useCallback } from "react";
import { AxiosRequestConfig } from "axios";
import axiosInstance from "../lib/axios";
import { ApiError } from "../types";

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
  execute: (config: AxiosRequestConfig) => Promise<T | null>;
  reset: () => void;
}

/**
 * Generic hook for one-off API calls with loading / error state.
 *
 * @example
 * const { data, loading, error, execute } = useApi<User>();
 * await execute({ method: "GET", url: "/users/1" });
 */
export function useApi<T = unknown>(): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(async (config: AxiosRequestConfig): Promise<T | null> => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await axiosInstance(config);
      setState({ data: response.data, loading: false, error: null });
      return response.data as T;
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: ApiError; status?: number }; message?: string };
      const apiError: ApiError = {
        message: axiosErr?.response?.data?.message ?? axiosErr?.message ?? "Unexpected error",
        statusCode: axiosErr?.response?.status ?? 500,
        errors: axiosErr?.response?.data?.errors,
      };
      setState({ data: null, loading: false, error: apiError });
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}
