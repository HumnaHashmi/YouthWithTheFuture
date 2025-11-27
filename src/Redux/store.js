// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';
import { mainApi } from '../api/mainApi';
import authReducer from '../Redux/Slice/authSlice';
import eventReducer from '../Redux/Slice/eventSlice'
import mentorReducer from '../Redux/Slice/mentorSlice'
export const store = configureStore({
  reducer: {
    auth: authReducer, // ✅ must exist so token is accessible
    events:eventReducer,
    mentors:mentorReducer,
    [authApi.reducerPath]: authApi.reducer,
    [mainApi.reducerPath]: mainApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(mainApi.middleware),
});
