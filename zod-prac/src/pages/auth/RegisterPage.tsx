import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerSchema, RegisterFormValues } from "../../lib/validations";
import { AppForm }       from "../../components/form/FormProvider";
import { TextField }     from "../../components/form/TextField";
import { PasswordField } from "../../components/form/PasswordField";
import { CheckboxField } from "../../components/form/CheckboxField";
import { Button }        from "../../components/ui/Button";
import axiosInstance     from "../../lib/axios";
import { useAuth }       from "../../hooks/useAuth";
import { AuthUser }      from "../../store/slices/authSlice";
import { useAppDispatch } from "../../store";
import { setCredentials } from "../../store/slices/authSlice";
import { useNavigate }   from "react-router-dom";

export default function RegisterPage() {
  const dispatch  = useAppDispatch();
  const navigate  = useNavigate();
  const [error, setError]     = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: RegisterFormValues) => {
    setError(null);
    setLoading(true);
    try {
      const res = await axiosInstance.post<{ user: AuthUser; token: string; refreshToken: string }>(
        "/auth/register", data
      );
      dispatch(setCredentials(res.data));
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Create account</h1>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <AppForm<RegisterFormValues>
        schema={registerSchema}
        defaultValues={{ name: "", email: "", password: "", confirmPassword: "" }}
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <TextField    name="name"            label="Full name"        required placeholder="Alice Kim" />
        <TextField    name="email"           label="Email address"    required type="email" placeholder="you@example.com" />
        <PasswordField name="password"       label="Password"         required placeholder="Min 8 characters" />
        <PasswordField name="confirmPassword" label="Confirm password" required placeholder="Repeat password" />
        <CheckboxField name="terms" label={<>I agree to the <a href="#" className="text-indigo-600 underline">Terms</a></>} />
        <Button type="submit" loading={loading} className="w-full">Create account</Button>
      </AppForm>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-indigo-600 hover:underline">Sign in</Link>
      </p>
    </>
  );
}
