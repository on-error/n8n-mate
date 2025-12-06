import axios, { type AxiosInstance } from 'axios';
import Constants from 'expo-constants';

// Configure the base URL for your API. Prefer using Expo config / env.
const EXPO_PUBLIC_API_BASE_URL: string =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (Constants.expoConfig?.extra as any)?.apiBaseUrl ?? 'http://10.0.2.2:3000';

export const axiosClient: AxiosInstance = axios.create({
  baseURL: EXPO_PUBLIC_API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example interceptors – adapt to your auth strategy.
axiosClient.interceptors.request.use((config) => {
  // const token = authStore.getState().token;
  // if (token) {
  //   config.headers.Authorization = `Bearer ${token}`;
  // }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // TODO: Add global error handling / Sentry logging, etc.
    return Promise.reject(error);
  },
);


