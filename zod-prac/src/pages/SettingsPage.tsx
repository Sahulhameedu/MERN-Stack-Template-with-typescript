import React from "react";
import { z } from "zod";
import { Container }  from "../components/layout/Container";
import { PageHeader } from "../components/layout/PageHeader";
import { Card, CardHeader } from "../components/layout/Card";
import { AppForm }    from "../components/form/FormProvider";
import { TextField }  from "../components/form/TextField";
import { SelectField } from "../components/form/SelectField";
import { Button }     from "../components/ui/Button";
import { useAppDispatch, useAppSelector } from "../store";
import { selectCurrentUser, selectTheme } from "../store/selectors";
import { setTheme }   from "../store/slices/uiSlice";
import { updateUser } from "../store/slices/authSlice";
import { useToast }   from "../hooks/useToast";
import { ToastContainer } from "../components/ui/ToastContainer";

const profileSchema = z.object({
  name:  z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
});
type ProfileValues = z.infer<typeof profileSchema>;

export default function SettingsPage() {
  const dispatch  = useAppDispatch();
  const user      = useAppSelector(selectCurrentUser);
  const theme     = useAppSelector(selectTheme);
  const { toasts, toast, dismiss } = useToast();

  const handleProfileSave = (data: ProfileValues) => {
    dispatch(updateUser(data));
    toast("Profile updated successfully", "success");
  };

  return (
    <Container maxWidth="2xl" className="py-8">
      <PageHeader
        title="Settings"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Settings" }]}
      />

      {/* Profile */}
      <Card className="mb-6">
        <CardHeader title="Profile" description="Update your personal information" />
        <AppForm<ProfileValues>
          schema={profileSchema}
          defaultValues={{ name: user?.name ?? "", email: user?.email ?? "" }}
          onSubmit={handleProfileSave}
          className="flex flex-col gap-4 max-w-md"
        >
          <TextField name="name"  label="Full name" required />
          <TextField name="email" label="Email"     required type="email" />
          <div><Button type="submit">Save changes</Button></div>
        </AppForm>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader title="Appearance" description="Customise the look and feel" />
        <div className="max-w-xs">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Theme</label>
          <div className="flex gap-2">
            {(["light", "dark", "system"] as const).map((t) => (
              <button
                key={t}
                onClick={() => dispatch(setTheme(t))}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm capitalize transition-colors ${
                  theme === t
                    ? "border-indigo-500 bg-indigo-50 font-medium text-indigo-700"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-400">Persisted to localStorage via Redux Persist.</p>
        </div>
      </Card>

      <ToastContainer toasts={toasts} dismiss={dismiss} />
    </Container>
  );
}
