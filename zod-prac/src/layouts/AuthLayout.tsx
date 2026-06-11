import React from "react";
import { Outlet } from "react-router-dom";

/**
 * Minimal centered layout for login / register / forgot-password pages.
 */
export const AuthLayout: React.FC = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-slate-100 to-slate-200 p-4">
    <div className="mb-8 text-center">
      <span className="text-3xl font-bold text-indigo-600">MyApp</span>
      <p className="mt-1 text-sm text-slate-500">Welcome back</p>
    </div>
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
      <Outlet />
    </div>
  </div>
);
