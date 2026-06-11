import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  avatar?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Called after successful login / token refresh */
    setCredentials(
      state,
      action: PayloadAction<{ user: AuthUser; token: string; refreshToken?: string }>
    ) {
      state.user          = action.payload.user;
      state.token         = action.payload.token;
      state.refreshToken  = action.payload.refreshToken ?? null;
      state.isAuthenticated = true;
      state.isLoading     = false;
    },
    /** Clear everything on logout */
    logout(state) {
      state.user            = null;
      state.token           = null;
      state.refreshToken    = null;
      state.isAuthenticated = false;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    /** Patch user fields without re-authenticating */
    updateUser(state, action: PayloadAction<Partial<AuthUser>>) {
      if (state.user) state.user = { ...state.user, ...action.payload };
    },
    /** Called by the token-refresh middleware */
    tokenRefreshed(state, action: PayloadAction<{ token: string; refreshToken?: string }>) {
      state.token        = action.payload.token;
      state.refreshToken = action.payload.refreshToken ?? state.refreshToken;
    },
  },
});

export const { setCredentials, logout, setLoading, updateUser, tokenRefreshed } = authSlice.actions;
export default authSlice.reducer;
