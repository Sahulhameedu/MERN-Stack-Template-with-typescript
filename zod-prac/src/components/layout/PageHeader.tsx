import React from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title, description, actions, breadcrumbs,
}) => (
  <div className="mb-6">
    {breadcrumbs && breadcrumbs.length > 0 && (
      <nav className="mb-2 flex items-center gap-1 text-sm text-slate-500" aria-label="Breadcrumb">
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span>/</span>}
            {crumb.href ? (
              <a href={crumb.href} className="hover:text-indigo-600 hover:underline">{crumb.label}</a>
            ) : (
              <span className={i === breadcrumbs.length - 1 ? "font-medium text-slate-700" : ""}>{crumb.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>
    )}
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  </div>
);
