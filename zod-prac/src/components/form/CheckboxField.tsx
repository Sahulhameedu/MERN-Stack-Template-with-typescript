import React from "react";
import { useFormContext } from "react-hook-form";

export interface CheckboxFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  name: string;
  label: React.ReactNode;
  hint?: string;
}

/**
 * React Hook Form-connected checkbox with accessible label.
 *
 * @example
 * <CheckboxField name="terms" label="I agree to the terms and conditions" required />
 */
export const CheckboxField: React.FC<CheckboxFieldProps> = ({
  name, label, hint, className = "", ...props
}) => {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name]?.message as string | undefined;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="flex cursor-pointer items-start gap-2.5">
        <input
          id={name}
          type="checkbox"
          {...register(name)}
          aria-invalid={!!error}
          className="mt-0.5 h-4 w-4 cursor-pointer rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0"
          {...props}
        />
        <span className="text-sm text-slate-700">{label}</span>
      </label>
      {error && <p className="ml-6 text-xs text-red-600" role="alert">{error}</p>}
      {!error && hint && <p className="ml-6 text-xs text-slate-400">{hint}</p>}
    </div>
  );
};
