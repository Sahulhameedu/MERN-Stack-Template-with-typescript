import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { TextField, TextFieldProps } from "./TextField";

type PasswordFieldProps = Omit<TextFieldProps, "type" | "rightIcon">;

/**
 * Password input with show/hide toggle.
 *
 * @example
 * <PasswordField name="password" label="Password" required />
 */
export const PasswordField: React.FC<PasswordFieldProps> = (props) => {
  const [show, setShow] = useState(false);

  return (
    <TextField
      {...props}
      type={show ? "text" : "password"}
      rightIcon={
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          className="pointer-events-auto text-slate-400 hover:text-slate-600"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
    />
  );
};
