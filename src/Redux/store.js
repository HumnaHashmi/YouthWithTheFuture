// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';
import { mainApi } from '../api/mainApi';
import authReducer from '../Redux/Slice/authSlice';
export const store = configureStore({
  reducer: {
    auth: authReducer, // ✅ must exist so token is accessible
    [authApi.reducerPath]: authApi.reducer,
    [mainApi.reducerPath]: mainApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(mainApi.middleware),
});
