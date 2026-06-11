import React from "react";
import { useFormContext } from "react-hook-form";
import { ChevronDown } from "lucide-react";
import { FormField } from "./FormField";
import { SelectOption } from "../../types";

export interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  name: string;
  label?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
}

/**
 * React Hook Form-connected native select.
 *
 * @example
 * <SelectField name="role" label="Role" options={roleOptions} placeholder="Pick a role" />
 */
export const SelectField: React.FC<SelectFieldProps> = ({
  name, label, hint, options, placeholder, className = "", required, ...props
}) => {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name]?.message as string | undefined;

  return (
    <FormField label={label} htmlFor={name} error={error} hint={hint} required={required}>
      <div className="relative">
        <select
          id={name}
          {...register(name)}
          aria-invalid={!!error}
          className={`w-full appearance-none rounded-lg border bg-white py-2 pl-3 pr-9 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 ${
            error
              ? "border-red-400 focus:border-red-400 focus:ring-red-200"
              : "border-slate-300 focus:border-indigo-400 focus:ring-indigo-200"
          } ${className}`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>
    </FormField>
  );
};
