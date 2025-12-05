import { configureStore, createSlice } from '@reduxjs/toolkit';
import authReducer from '../labs/lab6/authSlice';
import feedbackReducer from '../labs/lab6/feedbackSlice';
import usersReducer from '../labs/lab8/usersSlice';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    reset: (state) => { state.value = 0; },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    auth: authReducer,
    feedback: feedbackReducer,
    users: usersReducer,
  },
});
