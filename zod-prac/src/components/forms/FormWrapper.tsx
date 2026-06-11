import { ReactNode } from "react";
import { FieldValues, UseFormReturn, SubmitHandler } from "react-hook-form";
import { cn } from "../../lib/utils";

interface FormWrapperProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  children: ReactNode;
  className?: string;
}

export function FormWrapper<T extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: FormWrapperProps<T>) {
  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className={cn("space-y-5", className)}
    >
      {children}
    </form>
  );
}
