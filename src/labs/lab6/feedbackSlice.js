import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from './api';

// Получить все отзывы (GET /feedback)
export const fetchFeedback = createAsyncThunk('feedback/fetchAll', async () => api.listFeedback());
// Добавить новый отзыв (POST /feedback)
export const addFeedback = createAsyncThunk('feedback/add', async (payload) => api.addFeedback(payload));
// Удалить отзыв по id (DELETE /feedback/:id)
export const deleteFeedback = createAsyncThunk('feedback/delete', async (id) => { await api.deleteFeedback(id); return id; });
// Обновить отзыв (например, сменить статус) (PUT /feedback/:id)
export const updateFeedbackThunk = createAsyncThunk('feedback/update', async ({ id, payload }) => api.updateFeedback(id, payload));

// Слайс Redux для хранения списка отзывов и статуса загрузки
const slice = createSlice({
  name: 'feedback',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchFeedback.pending, (s)=>{s.status='loading'; s.error=null;})
     .addCase(fetchFeedback.fulfilled, (s, a)=>{s.items=a.payload; s.status='succeeded';})
     .addCase(fetchFeedback.rejected, (s, a)=>{s.status='failed'; s.error=a.error.message;})
     // После успешного добавления нового отзыва кладём его в начало списка
     .addCase(addFeedback.fulfilled, (s, a)=>{s.items.unshift(a.payload);})
     // После успешного удаления фильтруем элемент по id
     .addCase(deleteFeedback.fulfilled, (s, a)=>{s.items = s.items.filter(i=>i.id!==a.payload);})
     .addCase(updateFeedbackThunk.fulfilled, (s, a)=>{
       const updated = a.payload;
       const idx = s.items.findIndex(i => i.id === updated.id);
       if (idx !== -1) {
         s.items[idx] = updated;
       }
     });
  }
});

export default slice.reducer;
