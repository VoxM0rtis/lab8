import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from './api';

// чтобы после перезагрузки страницы оставаться залогиненным в лабе 6
const saved = (() => {
  try { return JSON.parse(localStorage.getItem('lab6_auth')) || null; } catch { return null; }
})();

// Авторизация: отправляем POST /auth/login на REST сервер
export const loginThunk = createAsyncThunk('auth/login', async (data) => {
  const user = await api.login(data);
  return user; // ожидаем структуру {id,email,profile}
});

// Регистрация: отправляем POST /auth/register
export const registerThunk = createAsyncThunk('auth/register', async (data) => {
  const user = await api.register(data);
  return user;
});

// Обновление профиля: отправляем PUT /users/:id
export const updateProfileThunk = createAsyncThunk('auth/updateProfile', async ({ id, profile }) => {
  const user = await api.updateUser(id, profile);
  return user;
});

// Слайс Redux, который хранит состояние авторизации и профиля пользователя
const slice = createSlice({
  name: 'auth',
  initialState: { user: saved, status: 'idle', error: null },
  reducers: {
    // Локальный logout: очищаем пользователя и localStorage
    logout: (state) => { state.user = null; localStorage.removeItem('lab6_auth'); },
  },
  extraReducers: (b) => {
    // Общие обработчики состояний промисов для login/register/updateProfile
    const fulfilled = (state, action) => {
      state.user = action.payload;
      state.status = 'succeeded';
      state.error = null;
      try {
        localStorage.setItem('lab6_auth', JSON.stringify(state.user));
      } catch {}
    };
    const pending = (state) => { state.status = 'loading'; state.error = null; };
    const rejected = (state, action) => { state.status = 'failed'; state.error = action.error.message || 'error'; };
    b.addCase(loginThunk.pending, pending).addCase(loginThunk.fulfilled, fulfilled).addCase(loginThunk.rejected, rejected);
    b.addCase(registerThunk.pending, pending).addCase(registerThunk.fulfilled, fulfilled).addCase(registerThunk.rejected, rejected);
    b.addCase(updateProfileThunk.pending, pending).addCase(updateProfileThunk.fulfilled, fulfilled).addCase(updateProfileThunk.rejected, rejected);
  }
});

export const { logout } = slice.actions;
export default slice.reducer;
