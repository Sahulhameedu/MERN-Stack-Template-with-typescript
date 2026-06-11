import { useRef } from "react";
import { FieldValues, Controller } from "react-hook-form";
import { FormFieldProps } from "../../types";
import { cn } from "../../lib/utils";

interface FileUploadProps<T extends FieldValues> extends FormFieldProps<T> {
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
}

export function FileUpload<T extends FieldValues>({
  name,
  label,
  form,
  disabled,
  className,
  required,
  helperText,
  accept,
  multiple = false,
  maxSizeMB = 5,
}: FileUploadProps<T>) {
  const { control, formState: { errors } } = form;
  const inputRef = useRef<HTMLInputElement>(null);
  const error = errors[name];
  const errorMessage = error?.message as string | undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) => {
          const files: File[] = value ? (Array.isArray(value) ? value : [value]) : [];

          return (
            <div>
              <div
                onClick={() => !disabled && inputRef.current?.click()}
                className={cn(
                  "flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-6",
                  "cursor-pointer transition-colors duration-150 text-center",
                  error
                    ? "border-red-300 bg-red-50"
                    : "border-gray-300 bg-gray-50 hover:border-indigo-400 hover:bg-indigo-50",
                  disabled && "cursor-not-allowed opacity-60"
                )}
              >
                <svg className="mb-2 h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-indigo-600">Click to upload</span> or drag and drop
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {accept ? accept.split(",").join(", ") : "All files"} — max {maxSizeMB}MB
                </p>
              </div>

              <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                disabled={disabled}
                className="sr-only"
                onChange={(e) => {
                  const fileList = e.target.files;
                  if (!fileList) return;
                  const selected = Array.from(fileList).filter(
                    (f) => f.size <= maxSizeMB * 1024 * 1024
                  );
                  onChange(multiple ? selected : selected[0]);
                }}
              />

              {files.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {files.map((file, i) => (
                    <li key={i} className="flex items-center justify-between rounded-md bg-gray-100 px-3 py-1.5 text-xs text-gray-700">
                      <span className="truncate">{file.name}</span>
                      <span className="ml-2 shrink-0 text-gray-400">
                        {(file.size / 1024).toFixed(0)} KB
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }}
      />

      {(errorMessage || helperText) && (
        <p className={cn("text-xs", errorMessage ? "text-red-500" : "text-gray-500")}>
          {errorMessage ?? helperText}
        </p>
      )}
    </div>
  );
}
