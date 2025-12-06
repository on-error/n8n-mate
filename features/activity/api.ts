import { axiosClient } from '@/lib/api-client';
import type { AxiosRequestConfig } from 'axios';
import type { UserActivityResponse } from './types';

export const getUserActivity = (
  page: number,
  pageLimit: number,
  config?: AxiosRequestConfig,
): Promise<UserActivityResponse> => {
  return axiosClient
    .get<UserActivityResponse>('/user/activity', {
      params: { page, pageLimit },
      ...(config ?? {}),
    })
    .then((res) => res.data);
};


