import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import Toast from 'react-native-toast-message';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: 'http://132.148.165.22:1597/api/',
  prepareHeaders: (headers, { getState }) => {
    const token = getState()?.auth?.token;
    if (token) {
      headers.set('Authorization', `bearer ${token}`);
    }
    return headers;
  },
});

export const baseQueryWithNetworkHandling = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result?.error?.status === 'FETCH_ERROR') {
    Toast.show({
      type: 'error',
      text1: 'No Internet Connection',
      text2: 'Please check your network and try again',
      position: 'bottom',
    });
  }

  return result;
};
