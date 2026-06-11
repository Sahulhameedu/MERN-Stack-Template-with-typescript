import React from "react";

interface FormFieldProps {
  label?: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Wrapper that supplies label, error message, and hint text for any input.
 */
export const FormField: React.FC<FormFieldProps> = ({
  label, htmlFor, error, hint, required, children, className = "",
}) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && (
      <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
      </label>
    )}
    {children}
    {error  && <p className="text-xs text-red-600" role="alert">{error}</p>}
    {!error && hint && <p className="text-xs text-slate-400">{hint}</p>}
  </div>
);
