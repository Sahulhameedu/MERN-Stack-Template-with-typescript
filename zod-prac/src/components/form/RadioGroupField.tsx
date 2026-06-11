import React from "react";
import { useFormContext } from "react-hook-form";
import { FormField } from "./FormField";
import { SelectOption } from "../../types";

export interface RadioGroupFieldProps {
  name: string;
  label?: string;
  hint?: string;
  required?: boolean;
  options: SelectOption[];
  orientation?: "horizontal" | "vertical";
}

/**
 * React Hook Form-connected radio group.
 *
 * @example
 * <RadioGroupField name="plan" label="Plan" options={planOptions} orientation="horizontal" />
 */
export const RadioGroupField: React.FC<RadioGroupFieldProps> = ({
  name, label, hint, required, options, orientation = "vertical",
}) => {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name]?.message as string | undefined;

  return (
    <FormField label={label} error={error} hint={hint} required={required}>
      <div
        role="radiogroup"
        className={`flex gap-3 ${orientation === "horizontal" ? "flex-row flex-wrap" : "flex-col"}`}
      >
        {options.map((o) => (
          <label key={o.value} className={`flex cursor-pointer items-center gap-2 ${o.disabled ? "cursor-not-allowed opacity-50" : ""}`}>
            <input
              type="radio"
              value={o.value}
              disabled={o.disabled}
              {...register(name)}
              className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0"
            />
            <span className="text-sm text-slate-700">{o.label}</span>
          </label>
        ))}
      </div>
    </FormField>
  );
};
