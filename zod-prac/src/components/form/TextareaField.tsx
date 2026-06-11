import React from "react";
import { useFormContext } from "react-hook-form";
import { FormField } from "./FormField";

export interface TextareaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label?: string;
  hint?: string;
  showCount?: boolean;
  maxLength?: number;
}

/**
 * React Hook Form-connected textarea.
 *
 * @example
 * <TextareaField name="bio" label="Bio" rows={4} showCount maxLength={280} />
 */
export const TextareaField: React.FC<TextareaFieldProps> = ({
  name, label, hint, showCount, maxLength, className = "", required, ...props
}) => {
  const { register, watch, formState: { errors } } = useFormContext();
  const error = errors[name]?.message as string | undefined;
  const value = watch(name) as string ?? "";

  return (
    <FormField label={label} htmlFor={name} error={error} hint={hint} required={required}>
      <textarea
        id={name}
        rows={4}
        maxLength={maxLength}
        {...register(name)}
        aria-invalid={!!error}
        className={`w-full resize-y rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 ${
          error
            ? "border-red-400 focus:border-red-400 focus:ring-red-200"
            : "border-slate-300 focus:border-indigo-400 focus:ring-indigo-200"
        } ${className}`}
        {...props}
      />
      {showCount && maxLength && (
        <p className="text-right text-xs text-slate-400">
          {value.length} / {maxLength}
        </p>
      )}
    </FormField>
  );
};
