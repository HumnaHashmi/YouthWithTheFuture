// src/api/mainApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_IMAGE_URL = 'http://132.148.165.22:1597/';

export const mainApi = createApi({
  reducerPath: 'mainApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://132.148.165.22:1597/api/',
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set('Authorization', ` bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['Book', 'Event', 'Common'],
  endpoints: (builder) => ({
    // 🟢 Get All Books (Paginated)
    getBookPageList: builder.mutation({
      query: (body) => ({
        url: 'Book/GetBookPageList',
        method: 'POST',
        body,
      }),
      transformResponse: (response) => ({
        ...response,
        data: {
          ...response.data,
          list:
            response?.data?.list?.map((book) => {
              // Handle both possible keys: bookPicturePath and bookPircturePath
              const path = book.bookPicturePath || book.bookPircturePath;

              return {
                ...book,
                bookPicturePath: path
                  ? `${BASE_IMAGE_URL}${path.replace(/\\/g, '/')}`
                  : null,
                bookPircturePath: path
                  ? `${BASE_IMAGE_URL}${path.replace(/\\/g, '/')}`
                  : null,
              };
            }) || [],
        },
      }),
    }),

    // 🟣 Get Fresh Read Books (Paginated)
    getFreshReadBookPageList: builder.mutation({
      query: (body) => ({
        url: 'Book/GetFreshReadBookPageList',
        method: 'POST',
        body,
      }),
       transformResponse: (response) => ({
  ...response,
  data: {
    ...response.data,
    list:
      response?.data?.list?.map((book) => {
        const path = book.bookPicturePath || book.bookPircturePath;
        const fullPath = path?.startsWith('http')
          ? path
          : `${BASE_IMAGE_URL}${path?.replace(/\\/g, '/')}`;

        return {
          ...book,
          bookPicturePath: fullPath,
          bookPircturePath: fullPath,
        };
      }) || [],
  },
}),

    }),

    getEventPageList: builder.mutation({
      query: (body) => ({
        url: 'Event/GetEventPageList',
        method: 'POST',
        body,
      }),
    }),

           transformResponse: (response) => ({
  ...response,
  data: {
    ...response.data,
    list:
      response?.data?.list?.map((event) => {
        const path = event.eventPicturePath || event.eventPircturePath;
        const fullPath = path?.startsWith('http')
          ? path
          : `${BASE_IMAGE_URL}${path?.replace(/\\/g, '/')}`;

        return {
          ...event,
          eventPicturePath: fullPath,
          eventPircturePath: fullPath,
        };
      }) || [],
  },
}),

  }),
});

export const {
  useGetBookPageListMutation,
  useGetFreshReadBookPageListMutation,
  useGetEventPageListMutation,
} = mainApi;
