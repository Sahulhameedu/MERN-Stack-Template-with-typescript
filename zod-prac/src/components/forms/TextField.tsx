import { FieldValues } from "react-hook-form";
import { FormFieldProps } from "../../types";
import { cn } from "../../lib/utils";

interface TextFieldProps<T extends FieldValues> extends FormFieldProps<T> {
  type?: "text" | "email" | "password" | "number" | "tel" | "url" | "search";
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  rows?: number;
  multiline?: boolean;
}

export function TextField<T extends FieldValues>({
  name,
  label,
  placeholder,
  form,
  type = "text",
  disabled = false,
  className,
  required,
  helperText,
  prefix,
  suffix,
  rows = 3,
  multiline = false,
}: TextFieldProps<T>) {
  const { register, formState: { errors } } = form;
  const error = errors[name];
  const errorMessage = error?.message as string | undefined;

  const inputClass = cn(
    "w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400",
    "transition-colors duration-150 outline-none",
    "focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20",
    "disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400",
    error
      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
      : "border-gray-300 hover:border-gray-400",
    prefix && "pl-9",
    suffix && "pr-9",
    className
  );

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {prefix}
          </span>
        )}

        {multiline ? (
          <textarea
            {...register(name)}
            placeholder={placeholder}
            disabled={disabled}
            rows={rows}
            className={cn(inputClass, "resize-y")}
          />
        ) : (
          <input
            {...register(name)}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            className={inputClass}
          />
        )}

        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {suffix}
          </span>
        )}
      </div>

      {(errorMessage || helperText) && (
        <p className={cn("text-xs", errorMessage ? "text-red-500" : "text-gray-500")}>
          {errorMessage ?? helperText}
        </p>
      )}
    </div>
  );
}
