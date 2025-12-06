import { axiosClient } from '@/lib/api-client';
import type { AxiosRequestConfig } from 'axios';
import type { LoginPayload, LoginResponse, UserDetailsResponse } from './types';

export const postLogin = (
  payload: LoginPayload,
  config?: AxiosRequestConfig,
): Promise<LoginResponse> => {
  return axiosClient
    .post<LoginResponse>('/auth/login', payload, config)
    .then((res) => res.data);
};

export const getUserDetails = (
  config?: AxiosRequestConfig,
): Promise<UserDetailsResponse> => {
  return axiosClient
    .get<UserDetailsResponse>('/user/me', config)
    .then((res) => res.data);
};


