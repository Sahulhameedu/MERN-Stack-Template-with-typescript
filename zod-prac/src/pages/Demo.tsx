/**
 * Demo page — showcases every component in the library.
 */
import React, { useState } from "react";
import { z } from "zod";
import { Mail, Phone, User } from "lucide-react";

import { Button }           from "../components/ui/Button";
import { Badge }            from "../components/ui/Badge";
import { Spinner }          from "../components/ui/Spinner";
import { Modal }            from "../components/ui/Modal";
import { Table }            from "../components/ui/Table";
import { Pagination }       from "../components/ui/Pagination";
import { ToastContainer }   from "../components/ui/ToastContainer";
import { Container }        from "../components/layout/Container";
import { PageHeader }       from "../components/layout/PageHeader";
import { Card, CardHeader } from "../components/layout/Card";
import { AppForm }          from "../components/form/FormProvider";
import { TextField }        from "../components/form/TextField";
import { PasswordField }    from "../components/form/PasswordField";
import { TextareaField }    from "../components/form/TextareaField";
import { SelectField }      from "../components/form/SelectField";
import { DatePickerField }  from "../components/form/DatePickerField";
import { CheckboxField }    from "../components/form/CheckboxField";
import { RadioGroupField }  from "../components/form/RadioGroupField";
import { SearchField }      from "../components/form/SearchField";
import { useDisclosure }    from "../hooks/useDisclosure";
import { useToast }         from "../hooks/useToast";

const demoSchema = z.object({
  name:     z.string().min(2, "Name must be at least 2 characters"),
  email:    z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  phone:    z.string().optional(),
  role:     z.string().min(1, "Select a role"),
  dob:      z.string().min(1, "Date of birth is required"),
  plan:     z.string().min(1, "Select a plan"),
  bio:      z.string().max(280).optional(),
  terms:    z.boolean().refine((v) => v, "You must accept the terms"),
});

type DemoValues = z.infer<typeof demoSchema>;

interface UserRow { id: number; name: string; email: string; role: string; status: string; }
const USERS: UserRow[] = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  name:   ["Alice Kim","Bob Patel","Carlos Wu","Diana Lee","Ethan Raj"][i % 5],
  email:  `user${i + 1}@example.com`,
  role:   ["Admin","Editor","Viewer"][i % 3],
  status: i % 4 === 0 ? "Inactive" : "Active",
}));

export default function Demo() {
  const modal = useDisclosure();
  const { toasts, toast, dismiss } = useToast();
  const [page, setPage] = useState(1);
  const LIMIT = 5;
  const sliced = USERS.slice((page - 1) * LIMIT, page * LIMIT);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <Container maxWidth="4xl">
        <PageHeader
          title="UI Component Library"
          description="React • React Hook Form • Zod • Tailwind • Axios"
          breadcrumbs={[{ label: "Docs", href: "#" }, { label: "Demo" }]}
          actions={
            <>
              <Button variant="outline" size="sm" onClick={() => toast("Info message", "info")}>Toast demo</Button>
              <Button size="sm" onClick={modal.open}>Open Modal</Button>
            </>
          }
        />

        {/* Buttons */}
        <Card className="mb-6">
          <CardHeader title="Buttons" description="Variants, sizes, loading and disabled states" />
          <div className="flex flex-wrap gap-3">
            {(["primary","secondary","outline","ghost","danger","success"] as const).map((v) => (
              <Button key={v} variant={v} className="capitalize">{v}</Button>
            ))}
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </Card>

        {/* Badges */}
        <Card className="mb-6">
          <CardHeader title="Badges" />
          <div className="flex flex-wrap gap-2">
            {(["default","primary","success","warning","danger","info"] as const).map((v) => (
              <Badge key={v} variant={v} className="capitalize">{v}</Badge>
            ))}
          </div>
        </Card>

        {/* Form */}
        <Card className="mb-6">
          <CardHeader title="Form Fields" description="All fields wired to React Hook Form + Zod" />
          <AppForm<DemoValues>
            schema={demoSchema}
            defaultValues={{ terms: false, plan: "", role: "", dob: "", name: "", email: "", password: "" }}
            onSubmit={(data) => { console.log(data); toast("Profile saved!", "success"); }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <TextField name="name"  label="Full name"  required leftIcon={<User  className="h-4 w-4" />} placeholder="Alice Kim" />
            <TextField name="email" label="Email"      required leftIcon={<Mail  className="h-4 w-4" />} type="email" placeholder="alice@example.com" />
            <PasswordField name="password" label="Password" required placeholder="Min 8 characters" />
            <TextField name="phone" label="Phone" leftIcon={<Phone className="h-4 w-4" />} placeholder="+91 98765 43210" />
            <SelectField name="role" label="Role" required placeholder="Select a role" options={[
              { label: "Admin",  value: "admin"  },
              { label: "Editor", value: "editor" },
              { label: "Viewer", value: "viewer" },
            ]} />
            <DatePickerField name="dob" label="Date of birth" required max={new Date().toISOString().split("T")[0]} />
            <RadioGroupField name="plan" label="Plan" required orientation="horizontal" options={[
              { label: "Free",       value: "free"       },
              { label: "Pro",        value: "pro"        },
              { label: "Enterprise", value: "enterprise" },
            ]} />
            <TextareaField name="bio" label="Bio" placeholder="Tell us about yourself…" showCount maxLength={280} className="sm:col-span-2" />
            <CheckboxField name="terms" label={<>I agree to the <a href="#" className="text-indigo-600 underline">Terms</a></>} required className="sm:col-span-2" />
            <div className="flex gap-3 sm:col-span-2">
              <Button type="submit">Save profile</Button>
              <Button type="reset" variant="outline">Reset</Button>
            </div>
          </AppForm>
        </Card>

        {/* Search */}
        <Card className="mb-6">
          <CardHeader title="Search Field" description="Debounced — not wired to RHF" />
          <SearchField onSearch={setSearchQuery} placeholder="Search anything…" className="max-w-sm" />
          {searchQuery && <p className="mt-2 text-sm text-slate-500">Debounced query: <code className="font-mono text-indigo-600">{searchQuery}</code></p>}
        </Card>

        {/* Spinners */}
        <Card className="mb-6">
          <CardHeader title="Spinners" />
          <div className="flex items-center gap-10">
            <Spinner size="sm" /><Spinner size="md" /><Spinner size="lg" />
          </div>
        </Card>

        {/* Table + Pagination */}
        <Card className="mb-6" noPadding>
          <div className="px-6 pt-6"><CardHeader title="Table" description="Sortable, with accessible pagination" /></div>
          <Table<UserRow>
            rowKey={(r) => r.id}
            data={sliced}
            columns={[
              { key: "id",     header: "#",      width: "56px" },
              { key: "name",   header: "Name",   sortable: true },
              { key: "email",  header: "Email",  sortable: true },
              { key: "role",   header: "Role",   render: (r) => <Badge variant="primary">{r.role}</Badge> },
              { key: "status", header: "Status", render: (r) => <Badge variant={r.status === "Active" ? "success" : "default"}>{r.status}</Badge> },
            ]}
          />
          <div className="px-6">
            <Pagination page={page} totalPages={Math.ceil(USERS.length / LIMIT)} total={USERS.length} limit={LIMIT} onPageChange={setPage} />
          </div>
        </Card>

        {/* Modal */}
        <Modal
          isOpen={modal.isOpen}
          onClose={modal.close}
          title="Confirm action"
          description="An accessible modal with keyboard navigation and scroll lock."
          footer={
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={modal.close}>Cancel</Button>
              <Button onClick={() => { toast("Confirmed!", "success"); modal.close(); }}>Confirm</Button>
            </div>
          }
        >
          <p className="text-sm text-slate-600">
            Press <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">Esc</kbd> or
            click outside to dismiss. Focus is trapped inside the dialog while it is open.
          </p>
        </Modal>

        <ToastContainer toasts={toasts} dismiss={dismiss} />
      </Container>
    </div>
  );
}
