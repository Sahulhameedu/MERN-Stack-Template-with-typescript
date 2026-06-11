import { FieldValues, Controller } from "react-hook-form";
import { FormFieldProps, SelectOption } from "../../types";
import { cn } from "../../lib/utils";

// ─── Checkbox ───────────────────────────────────────────────────────────────
interface CheckboxProps<T extends FieldValues> extends FormFieldProps<T> {
  checkLabel?: string;
}

export function Checkbox<T extends FieldValues>({
  name,
  label,
  checkLabel,
  form,
  disabled,
  className,
  helperText,
}: CheckboxProps<T>) {
  const { register, formState: { errors } } = form;
  const error = errors[name];
  const errorMessage = error?.message as string | undefined;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && <span className="text-sm font-medium text-gray-700">{label}</span>}

      <label className={cn("flex items-center gap-2 cursor-pointer", disabled && "cursor-not-allowed opacity-60")}>
        <input
          {...register(name)}
          type="checkbox"
          disabled={disabled}
          className={cn(
            "h-4 w-4 rounded border-gray-300 text-indigo-600",
            "focus:ring-2 focus:ring-indigo-500/20 focus:ring-offset-0",
            error && "border-red-400"
          )}
        />
        {checkLabel && <span className="text-sm text-gray-700">{checkLabel}</span>}
      </label>

      {(errorMessage || helperText) && (
        <p className={cn("text-xs", errorMessage ? "text-red-500" : "text-gray-500")}>
          {errorMessage ?? helperText}
        </p>
      )}
    </div>
  );
}

// ─── Radio Group ─────────────────────────────────────────────────────────────
interface RadioGroupProps<T extends FieldValues> extends FormFieldProps<T> {
  options: SelectOption[];
  orientation?: "horizontal" | "vertical";
}

export function RadioGroup<T extends FieldValues>({
  name,
  label,
  form,
  options,
  disabled,
  className,
  required,
  helperText,
  orientation = "vertical",
}: RadioGroupProps<T>) {
  const { control, formState: { errors } } = form;
  const error = errors[name];
  const errorMessage = error?.message as string | undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <span className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </span>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap")}>
            {options.map((opt) => (
              <label
                key={opt.value}
                className={cn(
                  "flex items-center gap-2 cursor-pointer text-sm text-gray-700",
                  disabled && "cursor-not-allowed opacity-60"
                )}
              >
                <input
                  type="radio"
                  value={opt.value}
                  checked={field.value === opt.value}
                  onChange={() => field.onChange(opt.value)}
                  disabled={disabled}
                  className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500/20"
                />
                {opt.label}
              </label>
            ))}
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
