import React, { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { AppForm }       from "../../components/form/FormProvider";
import { TextField }     from "../../components/form/TextField";
import { PasswordField } from "../../components/form/PasswordField";
import { CheckboxField } from "../../components/form/CheckboxField";
import { Button }        from "../../components/ui/Button";
import { useAuth }       from "../../hooks/useAuth";

const loginSchema = z.object({
  email:      z.string().email("Enter a valid email"),
  password:   z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});
type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login } = useAuth();
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: LoginValues) => {
    setError(null);
    setLoading(true);
    try {
      await login({ email: data.email, password: data.password });
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Sign in</h1>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 border border-red-200">
          {error}
        </div>
      )}

      <AppForm<LoginValues>
        schema={loginSchema}
        defaultValues={{ email: "", password: "", rememberMe: false }}
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <TextField name="email" label="Email address" type="email" required placeholder="you@example.com" />
        <PasswordField name="password" label="Password" required placeholder="Your password" />
        <div className="flex items-center justify-between">
          <CheckboxField name="rememberMe" label="Remember me" />
          <Link to="/forgot-password" className="text-sm text-indigo-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" loading={loading} className="w-full">
          Sign in
        </Button>
      </AppForm>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="font-medium text-indigo-600 hover:underline">Sign up</Link>
      </p>
    </>
  );
}
