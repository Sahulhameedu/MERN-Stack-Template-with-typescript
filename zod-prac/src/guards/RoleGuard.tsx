import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store";
import { selectCurrentUser } from "../store/selectors";
import type { AuthUser } from "../store/slices/authSlice";

interface RoleGuardProps {
  /** Roles that are allowed through */
  allowedRoles: AuthUser["role"][];
  /** Where to redirect if role check fails. Defaults to "/403" */
  redirectTo?: string;
}

/**
 * Restricts routes to specific user roles.
 * Must be nested inside <AuthGuard> since it assumes the user is authenticated.
 *
 * @example
 * <Route element={<RoleGuard allowedRoles={["admin"]} />}>
 *   <Route path="admin" element={<AdminPage />} />
 * </Route>
 */
export const RoleGuard: React.FC<RoleGuardProps> = ({
  allowedRoles,
  redirectTo = "/403",
}) => {
  const user = useAppSelector(selectCurrentUser);

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};
