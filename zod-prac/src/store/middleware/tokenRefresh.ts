import type { Middleware } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import axiosInstance from "../../lib/axios";
import { tokenRefreshed, logout } from "../slices/authSlice";

/**
 * Redux middleware that intercepts 401 actions and attempts a token refresh.
 * Re-dispatches the original action after a successful refresh.
 */
export const tokenRefreshMiddleware: Middleware<object, RootState> =
  (store) => (next) => async (action) => {
    const payload = (action as { payload?: { statusCode?: number } }).payload;
    if (payload?.statusCode !== 401) return next(action);

    const refreshToken = store.getState().auth.refreshToken;
    if (!refreshToken) {
      store.dispatch(logout());
      return next(action);
    }

    try {
      const res = await axiosInstance.post<{
        token: string;
        refreshToken: string;
      }>("/auth/refresh", { refreshToken });
      store.dispatch(tokenRefreshed(res.data));
    } catch {
      store.dispatch(logout());
    }

    return next(action);
  };
