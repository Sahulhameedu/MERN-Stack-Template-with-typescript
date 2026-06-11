import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function ForbiddenPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <p className="text-8xl font-black text-slate-200">403</p>
      <h1 className="text-2xl font-bold text-slate-800">Access denied</h1>
      <p className="text-slate-500">You don't have permission to view this page.</p>
      <Button as={Link} to="/dashboard" variant="outline">Go back</Button>
    </div>
  );
}
