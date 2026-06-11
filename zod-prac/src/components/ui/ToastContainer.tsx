import React from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { Toast, ToastVariant } from "../../hooks/useToast";

const icons: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
  error:   <XCircle     className="h-5 w-5 text-red-500" />,
  warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
  info:    <Info        className="h-5 w-5 text-sky-500" />,
};

const variantClass: Record<ToastVariant, string> = {
  success: "border-emerald-200 bg-emerald-50",
  error:   "border-red-200   bg-red-50",
  warning: "border-amber-200 bg-amber-50",
  info:    "border-sky-200   bg-sky-50",
};

interface ToastContainerProps {
  toasts: Toast[];
  dismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, dismiss }) => (
  <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2" aria-live="polite">
    {toasts.map((t) => (
      <div
        key={t.id}
        className={`flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg ${variantClass[t.variant]} animate-in slide-in-from-right-5 w-80`}
        role="alert"
      >
        {icons[t.variant]}
        <p className="flex-1 text-sm text-slate-800">{t.message}</p>
        <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-slate-400 hover:text-slate-600">
          <X className="h-4 w-4" />
        </button>
      </div>
    ))}
  </div>
);
