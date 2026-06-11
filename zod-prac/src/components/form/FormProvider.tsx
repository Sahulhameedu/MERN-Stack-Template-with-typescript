import React from "react";
import {
  useForm,
  FormProvider as RHFFormProvider,
  UseFormReturn,
  FieldValues,
  DefaultValues,
  Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ZodSchema } from "zod";

interface AppFormProps<TFormValues extends FieldValues> {
  schema?: ZodSchema<TFormValues>;
  defaultValues?: DefaultValues<TFormValues>;
  onSubmit: (data: TFormValues, methods: UseFormReturn<TFormValues>) => void | Promise<void>;
  children: React.ReactNode | ((methods: UseFormReturn<TFormValues>) => React.ReactNode);
  className?: string;
  id?: string;
}

/**
 * Wraps RHF + Zod resolver in a single component.
 * Provides form context to all child components.
 *
 * @example
 * <AppForm schema={loginSchema} defaultValues={{ email: "" }} onSubmit={handleLogin}>
 *   <TextField name="email" label="Email" />
 *   <Button type="submit">Login</Button>
 * </AppForm>
 */
export function AppForm<TFormValues extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  children,
  className = "",
  id,
}: AppFormProps<TFormValues>) {
  const methods = useForm<TFormValues>({
    resolver: schema ? (zodResolver(schema) as Resolver<TFormValues>) : undefined,
    defaultValues,
    mode: "onTouched",
  });

  return (
    <RHFFormProvider {...methods}>
      <form
        id={id}
        onSubmit={methods.handleSubmit((data) => onSubmit(data, methods))}
        noValidate
        className={className}
      >
        {typeof children === "function" ? children(methods) : children}
      </form>
    </RHFFormProvider>
  );
}
