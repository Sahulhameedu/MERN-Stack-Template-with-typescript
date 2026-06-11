import { FieldValues, Controller } from "react-hook-form";
import { FormFieldProps, SelectOption } from "../../types";
import { cn } from "../../lib/utils";

interface SelectProps<T extends FieldValues> extends FormFieldProps<T> {
  options: SelectOption[];
  emptyLabel?: string;
}

export function Select<T extends FieldValues>({
  name,
  label,
  form,
  options,
  disabled,
  className,
  required,
  helperText,
  emptyLabel = "Select an option",
}: SelectProps<T>) {
  const { control, formState: { errors } } = form;
  const error = errors[name];
  const errorMessage = error?.message as string | undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className="relative">
            <select
              {...field}
              disabled={disabled}
              className={cn(
                "w-full appearance-none rounded-lg border bg-white px-3 py-2 pr-9 text-sm text-gray-900",
                "transition-colors duration-150 outline-none cursor-pointer",
                "focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20",
                "disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400",
                error
                  ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
                  : "border-gray-300 hover:border-gray-400",
                !field.value && "text-gray-400",
                className
              )}
            >
              <option value="">{emptyLabel}</option>
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* Chevron */}
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>
        )}
      />

      {(errorMessage || helperText) && (
        <p className={cn("text-xs", errorMessage ? "text-red-500" : "text-gray-500")}>
          {errorMessage ?? helperText}
        </p>
      )}
    </div>
  );
}
