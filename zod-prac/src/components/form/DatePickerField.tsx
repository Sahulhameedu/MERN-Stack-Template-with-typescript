import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Calendar } from "lucide-react";
import { FormField } from "./FormField";

export interface DatePickerFieldProps {
  name: string;
  label?: string;
  hint?: string;
  required?: boolean;
  min?: string;  // "YYYY-MM-DD"
  max?: string;  // "YYYY-MM-DD"
  disabled?: boolean;
  className?: string;
}

/**
 * React Hook Form-connected date picker (native input[type=date]).
 * Value stored as ISO date string "YYYY-MM-DD".
 *
 * @example
 * <DatePickerField name="dob" label="Date of birth" required max={today} />
 */
export const DatePickerField: React.FC<DatePickerFieldProps> = ({
  name, label, hint, required, min, max, disabled, className = "",
}) => {
  const { control, formState: { errors } } = useFormContext();
  const error = errors[name]?.message as string | undefined;

  return (
    <FormField label={label} htmlFor={name} error={error} hint={hint} required={required}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className="relative">
            <input
              id={name}
              type="date"
              min={min}
              max={max}
              disabled={disabled}
              aria-invalid={!!error}
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value)}
              onBlur={field.onBlur}
              className={`w-full rounded-lg border bg-white py-2 pl-3 pr-9 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                error
                  ? "border-red-400 focus:border-red-400 focus:ring-red-200"
                  : "border-slate-300 focus:border-indigo-400 focus:ring-indigo-200"
              } ${className}`}
            />
            <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>
        )}
      />
    </FormField>
  );
};
