import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <p className="text-8xl font-black text-slate-200">404</p>
      <h1 className="text-2xl font-bold text-slate-800">Page not found</h1>
      <p className="text-slate-500">The page you're looking for doesn't exist or has been moved.</p>
      <Button as={Link} to="/dashboard" variant="outline">Go to Dashboard</Button>
    </div>
  );
}
