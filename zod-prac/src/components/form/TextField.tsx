import React from "react";
import { useFormContext } from "react-hook-form";
import { FormField } from "./FormField";

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const inputBase =
  "w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const inputValid = "border-slate-300 focus:border-indigo-400 focus:ring-indigo-200";
const inputError = "border-red-400 focus:border-red-400 focus:ring-red-200";

/**
 * React Hook Form-connected text input.
 *
 * @example
 * <TextField name="email" label="Email" type="email" required placeholder="you@example.com" />
 */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ name, label, hint, leftIcon, rightIcon, className = "", required, ...props }, _ref) => {
    const { register, formState: { errors } } = useFormContext();
    const error = errors[name]?.message as string | undefined;

    return (
      <FormField label={label} htmlFor={name} error={error} hint={hint} required={required}>
        <div className="relative">
          {leftIcon && (
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
              {leftIcon}
            </span>
          )}
          <input
            id={name}
            {...register(name)}
            aria-invalid={!!error}
            aria-describedby={error ? `${name}-error` : undefined}
            className={`${inputBase} ${error ? inputError : inputValid} ${leftIcon ? "pl-9" : ""} ${rightIcon ? "pr-9" : ""} ${className}`}
            {...props}
          />
          {rightIcon && (
            <span className="absolute inset-y-0 right-3 flex items-center text-slate-400 pointer-events-none">
              {rightIcon}
            </span>
          )}
        </div>
      </FormField>
    );
  }
);
TextField.displayName = "TextField";
