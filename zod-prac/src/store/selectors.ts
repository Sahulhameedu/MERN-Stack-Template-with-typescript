import { RootState } from "./index";

// ── Auth selectors ─────────────────────────────────────────────────────────────
export const selectCurrentUser    = (s: RootState) => s.auth.user;
export const selectToken          = (s: RootState) => s.auth.token;
export const selectIsAuthenticated= (s: RootState) => s.auth.isAuthenticated;
export const selectAuthLoading    = (s: RootState) => s.auth.isLoading;
export const selectIsAdmin        = (s: RootState) => s.auth.user?.role === "admin";

// ── UI selectors ──────────────────────────────────────────────────────────────
export const selectTheme              = (s: RootState) => s.ui.theme;
export const selectSidebarOpen        = (s: RootState) => s.ui.sidebarOpen;
export const selectSidebarCollapsed   = (s: RootState) => s.ui.sidebarCollapsed;
export const selectGlobalLoading      = (s: RootState) => s.ui.globalLoading;
export const selectNotifications      = (s: RootState) => s.ui.notifications;
export const selectUnreadCount        = (s: RootState) =>
  s.ui.notifications.filter((n) => !n.read).length;

// ── User selectors ────────────────────────────────────────────────────────────
export const selectUserList    = (s: RootState) => s.users.list;
export const selectUserTotal   = (s: RootState) => s.users.total;
export const selectSelectedUser= (s: RootState) => s.users.selected;
export const selectUsersLoading= (s: RootState) => s.users.loading;
export const selectUsersError  = (s: RootState) => s.users.error;
