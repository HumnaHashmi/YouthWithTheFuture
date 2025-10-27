import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';
import { mainApi } from '../api/mainApi';
export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
  [mainApi.reducerPath]: mainApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
  .concat(authApi.middleware)
  .concat(mainApi.middleware),
});
