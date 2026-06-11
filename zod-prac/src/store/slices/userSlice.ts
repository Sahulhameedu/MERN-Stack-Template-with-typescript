import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/axios";
import { PaginatedResponse } from "../../types";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
  createdAt: string;
}

interface UserState {
  list: User[];
  selected: User | null;
  total: number;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  list: [],
  selected: null,
  total: 0,
  loading: false,
  error: null,
};

// ── Async Thunks ─────────────────────────────────────────────────────────────

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (params: { page?: number; limit?: number; search?: string } = {}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get<PaginatedResponse<User>>("/users", { params });
      return res.data;
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      return rejectWithValue(e?.response?.data?.message ?? "Failed to fetch users");
    }
  }
);

export const fetchUserById = createAsyncThunk(
  "users/fetchById",
  async (id: string, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get<User>(`/users/${id}`);
      return res.data;
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      return rejectWithValue(e?.response?.data?.message ?? "User not found");
    }
  }
);

export const createUser = createAsyncThunk(
  "users/create",
  async (payload: Omit<User, "id" | "createdAt">, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post<User>("/users", payload);
      return res.data;
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      return rejectWithValue(e?.response?.data?.message ?? "Failed to create user");
    }
  }
);

export const updateUser = createAsyncThunk(
  "users/update",
  async ({ id, ...payload }: Partial<User> & { id: string }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.patch<User>(`/users/${id}`, payload);
      return res.data;
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      return rejectWithValue(e?.response?.data?.message ?? "Failed to update user");
    }
  }
);

export const deleteUser = createAsyncThunk(
  "users/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/users/${id}`);
      return id;
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      return rejectWithValue(e?.response?.data?.message ?? "Failed to delete user");
    }
  }
);

// ── Slice ─────────────────────────────────────────────────────────────────────

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearSelected(state) { state.selected = null; },
    clearError(state)    { state.error    = null; },
    optimisticUpdateUser(state, action: PayloadAction<Partial<User> & { id: string }>) {
      const idx = state.list.findIndex((u) => u.id === action.payload.id);
      if (idx !== -1) state.list[idx] = { ...state.list[idx], ...action.payload };
    },
  },
  extraReducers: (builder) => {
    // fetchUsers
    builder
      .addCase(fetchUsers.pending,   (state)         => { state.loading = true;  state.error = null; })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list    = action.payload.data;
        state.total   = action.payload.total;
      })
      .addCase(fetchUsers.rejected,  (state, action) => { state.loading = false; state.error = action.payload as string; })

    // fetchUserById
      .addCase(fetchUserById.pending,   (state)         => { state.loading = true;  state.error = null; })
      .addCase(fetchUserById.fulfilled, (state, action) => { state.loading = false; state.selected = action.payload; })
      .addCase(fetchUserById.rejected,  (state, action) => { state.loading = false; state.error = action.payload as string; })

    // createUser
      .addCase(createUser.fulfilled, (state, action) => { state.list.unshift(action.payload); state.total += 1; })

    // updateUser
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.list.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
        if (state.selected?.id === action.payload.id) state.selected = action.payload;
      })

    // deleteUser
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.list  = state.list.filter((u) => u.id !== action.payload);
        state.total -= 1;
      });
  },
});

export const { clearSelected, clearError, optimisticUpdateUser } = userSlice.actions;
export default userSlice.reducer;
