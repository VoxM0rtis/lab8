import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../lab6/api';

// Redux‑слайс пользователей для админ‑панели лабораторной 8

export const fetchUsers = createAsyncThunk('users/fetchAll', async () => api.listUsers());

export const updateUserAdmin = createAsyncThunk(
  'users/updateAdmin',
  async ({ id, patch }) => api.updateUserMeta(id, patch),
);

export const deleteUserAdmin = createAsyncThunk(
  'users/deleteAdmin',
  async (id) => {
    await api.deleteUser(id);
    return id;
  },
);

const slice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'error';
      })
      .addCase(updateUserAdmin.fulfilled, (state, action) => {
        const updated = action.payload;
        const idx = state.items.findIndex((u) => u.id === updated.id);
        if (idx !== -1) {
          state.items[idx] = updated;
        }
      })
      .addCase(deleteUserAdmin.fulfilled, (state, action) => {
        const id = action.payload;
        state.items = state.items.filter((u) => u.id !== id);
      });
  },
});

export default slice.reducer;
