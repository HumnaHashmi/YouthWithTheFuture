// src/api/authApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import normalizeImage from '../utils/normalizeImage';
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://132.148.165.22:1597/api/', // ✅ only base URL (no /api)
  prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    //  REGISTER USER
    registerUser: builder.mutation({
      query: (body) => ({
        url: 'Auth/Register',
        method: 'POST',
        body,
      }),
    }),

    // LOGIN USER
   loginUser: builder.mutation({
  query: (body) => ({
    url: 'Auth/Login',
    method: 'POST',
    body,
  }),
  transformResponse: (response) => {
    if (response?.data?.user?.profilePicture) {
      return {
        ...response,
        data: {
          ...response.data,
          user: {
            ...response.data.user,
            profilePicture: response.data.user.profilePicture.startsWith('http')
              ? response.data.user.profilePicture
              : normalizeImage(response.data.user.profilePicture),
          },
        },
      };
    }
    return response;
  },
}),

    verifyAuthCode: builder.mutation({
      query: (body) => ({
        url: 'Auth/VerifyAuthCode',
        method: 'POST',
        body,
      }),
    }),
    resendAuthCode: builder.mutation({
      query: ({ emailAddress, AuthCodeTypeId }) => ({
        url: `Auth/ResendAuthCode?emailAddress=${encodeURIComponent(emailAddress)}&AuthCodeTypeId=${AuthCodeTypeId}`,
        method: 'POST',
      }),
}),
  forgotPassword: builder.mutation({
    query: (body) => ({
      url: 'Auth/ForgotPassword',
      method: 'POST',
      body,
    }),
  }),
  resetPassword: builder.mutation({
    query: (body) => ({
      url: 'Auth/ChangePassword',
      method: 'POST',
      body,
    }),
  }),
  logoutUser: builder.mutation({
    query: () => ({
      url: 'Auth/Logout',
      method: 'POST',
    }),
    }),
changePassword:builder.mutation({
  query:(body)=>({
    url:'Auth/ChangePassword',
    method:'POST',
    body,
  })
}),
checkCurrentPassword:builder.mutation({
  query:(body)=>({
    url:'Auth/CheckCurrentPassword',
    method:'POST',
    body
  })
})
  }),

});
// ✅ Export ready-to-use hooks
export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useVerifyAuthCodeMutation,
  useResendAuthCodeMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useLogoutUserMutation,
  useChangePasswordMutation,
  useCheckCurrentPasswordMutation
} = authApi;
