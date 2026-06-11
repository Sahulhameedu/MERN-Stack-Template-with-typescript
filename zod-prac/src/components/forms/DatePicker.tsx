import { FieldValues } from "react-hook-form";
import { FormFieldProps } from "../../types";
import { cn } from "../../lib/utils";

interface DatePickerProps<T extends FieldValues> extends FormFieldProps<T> {
  min?: string;
  max?: string;
  type?: "date" | "datetime-local" | "month" | "time";
}

export function DatePicker<T extends FieldValues>({
  name,
  label,
  form,
  disabled,
  className,
  required,
  helperText,
  min,
  max,
  type = "date",
}: DatePickerProps<T>) {
  const {
    register,
    formState: { errors },
  } = form;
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

      <div className="relative">
        <input
          {...register(name)}
          type={type}
          min={min}
          max={max}
          disabled={disabled}
          className={cn(
            "w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900",
            "transition-colors duration-150 outline-none",
            "focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20",
            "disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400",
            error
              ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
              : "border-gray-300 hover:border-gray-400",
            className,
          )}
        />
      </div>

      {(errorMessage || helperText) && (
        <p
          className={cn(
            "text-xs",
            errorMessage ? "text-red-500" : "text-gray-500",
          )}
        >
          {errorMessage ?? helperText}
        </p>
      )}
    </div>
  );
}
