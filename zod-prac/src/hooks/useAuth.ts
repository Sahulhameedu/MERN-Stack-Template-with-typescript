import { useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store";
import { setCredentials, logout as logoutAction, setLoading } from "../store/slices/authSlice";
import { selectCurrentUser, selectIsAuthenticated, selectAuthLoading, selectIsAdmin } from "../store/selectors";
import axiosInstance from "../lib/axios";
import { AuthUser } from "../store/slices/authSlice";

interface LoginPayload  { email: string; password: string; }
interface LoginResponse { user: AuthUser; token: string; refreshToken: string; }

/**
 * Auth hook — login, logout, current user, role helpers.
 *
 * @example
 * const { user, login, logout, isAdmin } = useAuth();
 */
export function useAuth() {
  const dispatch        = useAppDispatch();
  const navigate        = useNavigate();
  const location        = useLocation();
  const user            = useAppSelector(selectCurrentUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading       = useAppSelector(selectAuthLoading);
  const isAdmin         = useAppSelector(selectIsAdmin);

  const login = useCallback(async (payload: LoginPayload) => {
    dispatch(setLoading(true));
    const res = await axiosInstance.post<LoginResponse>("/auth/login", payload);
    dispatch(setCredentials(res.data));
    const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? "/dashboard";
    navigate(from, { replace: true });
  }, [dispatch, navigate, location]);

  const logout = useCallback(() => {
    dispatch(logoutAction());
    navigate("/login", { replace: true });
  }, [dispatch, navigate]);

  const hasRole = useCallback(
    (role: AuthUser["role"] | AuthUser["role"][]) => {
      if (!user) return false;
      return Array.isArray(role) ? role.includes(user.role) : user.role === role;
    },
    [user]
  );

  return { user, isAuthenticated, isLoading, isAdmin, login, logout, hasRole };
}
