import { z } from "zod";

// ─── Primitives ──────────────────────────────────────────────────────────────
export const requiredString = (label = "This field") =>
  z.string({ required_error: `${label} is required` }).min(1, `${label} is required`);

export const optionalString = z.string().optional();

export const emailSchema = z
  .string({ required_error: "Email is required" })
  .email("Enter a valid email address");

export const phoneSchema = z
  .string()
  .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number");

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Must contain at least one uppercase letter")
  .regex(/[0-9]/, "Must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Must contain at least one special character");

export const dateSchema = z
  .string({ required_error: "Date is required" })
  .refine((val) => !isNaN(Date.parse(val)), { message: "Enter a valid date" });

export const positiveNumber = z
  .number({ invalid_type_error: "Must be a number" })
  .positive("Must be greater than 0");

export const nonNegativeNumber = z
  .number({ invalid_type_error: "Must be a number" })
  .nonnegative("Must be 0 or greater");

// ─── Compound Schemas ────────────────────────────────────────────────────────
export const addressSchema = z.object({
  line1: requiredString("Address line 1"),
  line2: optionalString,
  city: requiredString("City"),
  state: requiredString("State"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  country: z.string().default("India"),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

export const registerSchema = z
  .object({
    firstName: requiredString("First name"),
    lastName: requiredString("Last name"),
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  pageSize: z.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});

// ─── Type Exports ────────────────────────────────────────────────────────────
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type AddressFormData = z.infer<typeof addressSchema>;
export type PaginationParams = z.infer<typeof paginationSchema>;
