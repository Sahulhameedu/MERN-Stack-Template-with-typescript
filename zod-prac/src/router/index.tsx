import React, { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import { AppLayout }  from "../layouts/AppLayout";
import { AuthLayout } from "../layouts/AuthLayout";
import { AuthGuard }  from "../guards/AuthGuard";
import { GuestGuard } from "../guards/GuestGuard";
import { RoleGuard }  from "../guards/RoleGuard";
import { Spinner }    from "../components/ui/Spinner";

// ── Lazy-loaded pages ─────────────────────────────────────────────────────────
const LoginPage     = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage  = lazy(() => import("../pages/auth/RegisterPage"));
const DashboardPage = lazy(() => import("../pages/DashboardPage"));
const UsersPage     = lazy(() => import("../pages/UsersPage"));
const SettingsPage  = lazy(() => import("../pages/SettingsPage"));
const NotFoundPage  = lazy(() => import("../pages/NotFoundPage"));
const ForbiddenPage = lazy(() => import("../pages/ForbiddenPage"));

// ── Suspense fallback ─────────────────────────────────────────────────────────
const PageLoader = () => (
  <div className="flex h-full items-center justify-center py-20">
    <Spinner size="lg" />
  </div>
);

// ── Route tree ────────────────────────────────────────────────────────────────
const router = createBrowserRouter([
  // ── Public / guest-only routes ──────────────────────────────────────────────
  {
    element: <GuestGuard />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login",    element: <Suspense fallback={<PageLoader />}><LoginPage /></Suspense> },
          { path: "/register", element: <Suspense fallback={<PageLoader />}><RegisterPage /></Suspense> },
        ],
      },
    ],
  },

  // ── Protected routes (must be authenticated) ────────────────────────────────
  {
    element: <AuthGuard />,
    children: [
      {
        element: <AppLayout />,
        children: [
          // Default redirect
          { index: true, element: <Navigate to="/dashboard" replace /> },

          // All-roles pages
          { path: "/dashboard", element: <Suspense fallback={<PageLoader />}><DashboardPage /></Suspense> },
          { path: "/settings",  element: <Suspense fallback={<PageLoader />}><SettingsPage /></Suspense> },

          // Admin-only pages
          {
            element: <RoleGuard allowedRoles={["admin"]} />,
            children: [
              { path: "/users",     element: <Suspense fallback={<PageLoader />}><UsersPage /></Suspense> },
            ],
          },
        ],
      },
    ],
  },

  // ── Error pages ─────────────────────────────────────────────────────────────
  { path: "/403", element: <Suspense fallback={<PageLoader />}><ForbiddenPage /></Suspense> },
  { path: "*",    element: <Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense> },
]);

// ── Provider component (use in main.tsx / App.tsx) ────────────────────────────
export const AppRouter: React.FC = () => <RouterProvider router={router} />;

export { router };
