import React from "react";
import { Container }  from "../components/layout/Container";
import { PageHeader } from "../components/layout/PageHeader";
import { Card, CardHeader } from "../components/layout/Card";
import { Badge }      from "../components/ui/Badge";
import { useAppSelector } from "../store";
import { selectCurrentUser, selectNotifications } from "../store/selectors";

export default function DashboardPage() {
  const user          = useAppSelector(selectCurrentUser);
  const notifications = useAppSelector(selectNotifications);

  return (
    <Container className="py-8">
      <PageHeader
        title={`Welcome back, ${user?.name ?? "User"} 👋`}
        description="Here's what's happening today."
        breadcrumbs={[{ label: "Dashboard" }]}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { label: "Total Users",   value: "1,284", variant: "primary"  as const },
          { label: "Active Today",  value: "342",   variant: "success"  as const },
          { label: "Pending Tasks", value: "17",    variant: "warning"  as const },
        ].map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{stat.value}</p>
            <Badge variant={stat.variant} className="mt-2">View details</Badge>
          </Card>
        ))}
      </div>

      {notifications.length > 0 && (
        <Card className="mt-6">
          <CardHeader title="Recent Notifications" />
          <ul className="divide-y divide-slate-100">
            {notifications.slice(0, 5).map((n) => (
              <li key={n.id} className={`flex items-start gap-3 py-3 ${!n.read ? "font-medium" : "text-slate-500"}`}>
                {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />}
                <div className={n.read ? "ml-5" : ""}>
                  <p className="text-sm text-slate-900">{n.title}</p>
                  <p className="text-xs text-slate-400">{n.message}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </Container>
  );
}
