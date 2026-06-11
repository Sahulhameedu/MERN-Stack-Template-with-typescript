import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Settings,
  Bell,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store";
import {
  toggleSidebar,
  toggleSidebarCollapse,
  setSidebarOpen,
  markAllNotificationsRead,
} from "../store/slices/uiSlice";
import { logout } from "../store/slices/authSlice";
import {
  selectCurrentUser,
  selectSidebarOpen,
  selectSidebarCollapsed,
  selectUnreadCount,
} from "../store/selectors";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
  roles?: Array<"admin" | "editor" | "viewer">;
}

const NAV_ITEMS: NavItem[] = [
  {
    to: "/dashboard",
    icon: <LayoutDashboard className="h-5 w-5" />,
    label: "Dashboard",
  },
  {
    to: "/users",
    icon: <Users className="h-5 w-5" />,
    label: "Users",
    roles: ["admin"],
  },
  {
    to: "/settings",
    icon: <Settings className="h-5 w-5" />,
    label: "Settings",
  },
];

export const AppLayout: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectCurrentUser);
  const sidebarOpen = useAppSelector(selectSidebarOpen);
  const collapsed = useAppSelector(selectSidebarCollapsed);
  const unread = useAppSelector(selectUnreadCount);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const visibleNavItems = NAV_ITEMS.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role)),
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-30 flex flex-col bg-white border-r border-slate-200
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${collapsed ? "w-16" : "w-64"}
        `}
      >
        {/* Logo */}
        <div
          className={`flex h-16 items-center border-b border-slate-100 px-4 ${collapsed ? "justify-center" : "justify-between"}`}
        >
          {!collapsed && (
            <span className="text-lg font-bold text-indigo-600">MyApp</span>
          )}
          <button
            onClick={() => dispatch(toggleSidebarCollapse())}
            className="hidden rounded-md p-1.5 text-slate-400 hover:bg-slate-100 lg:flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={() => dispatch(setSidebarOpen(false))}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors mb-0.5
                ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }
                ${collapsed ? "justify-center" : ""}`
              }
            >
              {item.icon}
              {!collapsed && item.label}
            </NavLink>
          ))}
        </nav>

        {/* User footer */}
        <div
          className={`border-t border-slate-100 p-3 ${collapsed ? "flex justify-center" : ""}`}
        >
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                {user?.name?.[0]?.toUpperCase() ?? "U"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900">
                  {user?.name}
                </p>
                <p className="truncate text-xs text-slate-400">{user?.role}</p>
              </div>
              <button
                onClick={handleLogout}
                title="Logout"
                className="text-slate-400 hover:text-red-500"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              title="Logout"
              className="text-slate-400 hover:text-red-500"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </aside>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="rounded-md p-2 text-slate-400 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => dispatch(markAllNotificationsRead())}
              className="relative"
              aria-label={`${unread} unread notifications`}
            >
              <Bell className="h-5 w-5" />
              {unread > 0 && (
                <Badge
                  variant="danger"
                  className="absolute -right-1 -top-1 h-5 min-w-[1.25rem] justify-center px-1 text-[10px]"
                >
                  {unread > 9 ? "9+" : unread}
                </Badge>
              )}
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
