import {
    useMutation,
    useQuery,
    type UseMutationResult,
    type UseQueryResult,
} from '@tanstack/react-query';
import type { AxiosRequestConfig } from 'axios';
import { getUserDetails, postLogin } from './api';
import type { LoginPayload, LoginResponse, UserDetailsResponse } from './types';

// LOGIN MUTATION
export const useLogin = (
  opts?: MutationConfig<LoginResponse, LoginPayload>,
): UseMutationResult<
  LoginResponse,
  AxiosErrorResponse,
  LoginPayload,
  unknown
> => {
  const { ...mutationConfig } = opts ?? {};

  return useMutation<LoginResponse, AxiosErrorResponse, LoginPayload>({
    mutationFn: (payload) =>
      postLogin(
        payload,
        (mutationConfig as MutationConfig<LoginResponse, LoginPayload> &
          { apiConfig?: AxiosRequestConfig })?.apiConfig,
      ),
    ...mutationConfig,
  });
};

// GET USER DETAILS QUERY
export const useGetUserDetails = <Override = UserDetailsResponse>(
  opts?: UseQueryOption<UserDetailsResponse, Override>,
): UseQueryResult<Override, ErrorMessage[] | ErrorMessage> => {
  const {
    key = ['user-details'],
    useQueryConfig,
    apiConfig,
  } = opts || {};

  return useQuery<
    UserDetailsResponse,
    ErrorMessage[] | ErrorMessage,
    Override
  >({
    queryKey: key,
    queryFn: () => getUserDetails(apiConfig),
    ...(useQueryConfig as QueryConfig<UserDetailsResponse, Override>),
  });
};


