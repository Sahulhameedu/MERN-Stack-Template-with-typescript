import React from "react";
import { Loader2 } from "lucide-react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizeMap = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-10 w-10" };

export const Spinner: React.FC<SpinnerProps> = ({ size = "md", className = "", label = "Loading…" }) => (
  <div className={`flex flex-col items-center justify-center gap-2 ${className}`} role="status">
    <Loader2 className={`${sizeMap[size]} animate-spin text-indigo-600`} aria-hidden="true" />
    <span className="sr-only">{label}</span>
  </div>
);
