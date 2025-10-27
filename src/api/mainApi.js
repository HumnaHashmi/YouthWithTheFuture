// src/api/mainApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const mainApi = createApi({
  reducerPath: 'mainApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://132.148.165.22:1597/api/',
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['Book', 'Common', 'Event'],
  endpoints: (builder) => ({
    // 🟢 Get All Books (Paginated)
    getBookPageList: builder.mutation({
      query: (body) => ({
        url: 'Book/GetBookPageList',
        method: 'POST',
        body,
      }),
    }),

    // 🟣 Get Fresh Read Books (Paginated)
    getFreshReadBookPageList: builder.mutation({
      query: (body) => ({
        url: 'Book/GetFreshReadBookPageList',
        method: 'POST',
        body,
      }),
    }),

   
  }),
});

// ✅ Export hooks
export const {
  useGetBookPageListMutation,
  useGetFreshReadBookPageListMutation,
} = mainApi;
