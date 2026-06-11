import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store";
import { selectIsAuthenticated } from "../store/selectors";

/**
 * Prevents authenticated users from accessing guest-only pages (login, register).
 * Redirects to the page they came from, or "/" by default.
 */
export const GuestGuard: React.FC = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const location        = useLocation();
  const from            = (location.state as { from?: Location })?.from?.pathname ?? "/dashboard";

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
};
