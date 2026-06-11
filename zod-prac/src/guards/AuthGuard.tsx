import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store";
import { selectIsAuthenticated, selectAuthLoading } from "../store/selectors";
import { Spinner } from "../components/ui/Spinner";

/**
 * Protects routes that require authentication.
 * Saves the attempted URL so we can redirect back after login.
 *
 * Usage: wrap protected routes with <Route element={<AuthGuard />}>
 */
export const AuthGuard: React.FC = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading = useAppSelector(selectAuthLoading);
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="lg" label="Checking session…" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};
