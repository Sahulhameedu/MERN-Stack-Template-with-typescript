import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import {
  persistStore,
  persistReducer,
  FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage

import authReducer  from "./slices/authSlice";
import uiReducer    from "./slices/uiSlice";
import userReducer  from "./slices/userSlice";
import { tokenRefreshMiddleware } from "./middleware/tokenRefresh";

// ── Persist configs ───────────────────────────────────────────────────────────

/** Auth: persist token + user so sessions survive page refresh */
const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["token", "refreshToken", "user", "isAuthenticated"],
};

/** UI: persist theme and sidebar state only */
const uiPersistConfig = {
  key: "ui",
  storage,
  whitelist: ["theme", "sidebarCollapsed"],
};

// ── Root reducer ──────────────────────────────────────────────────────────────

const rootReducer = combineReducers({
  auth:  persistReducer(authPersistConfig,  authReducer),
  ui:    persistReducer(uiPersistConfig,    uiReducer),
  users: userReducer,   // NOT persisted — always fetch fresh
});

// ── Store ─────────────────────────────────────────────────────────────────────

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // redux-persist actions contain non-serializable values
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(tokenRefreshMiddleware),
  devTools: import.meta.env.DEV,
});

export const persistor = persistStore(store);

// ── Types ─────────────────────────────────────────────────────────────────────

export type RootState    = ReturnType<typeof rootReducer>;
export type AppDispatch  = typeof store.dispatch;

// ── Typed hooks (use these instead of plain useDispatch/useSelector) ──────────

export const useAppDispatch: () => AppDispatch              = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
