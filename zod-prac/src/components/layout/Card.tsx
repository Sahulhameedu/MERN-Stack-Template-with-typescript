import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = "", noPadding = false }) => (
  <div className={`rounded-xl border border-slate-200 bg-white shadow-sm ${noPadding ? "" : "p-6"} ${className}`}>
    {children}
  </div>
);

export const CardHeader: React.FC<{ title: string; description?: string; actions?: React.ReactNode }> = ({
  title, description, actions,
}) => (
  <div className="mb-4 flex items-start justify-between gap-4">
    <div>
      <h3 className="font-semibold text-slate-900">{title}</h3>
      {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
    </div>
    {actions && <div>{actions}</div>}
  </div>
);
