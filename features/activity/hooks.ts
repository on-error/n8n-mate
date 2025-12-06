import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { getUserActivity } from './api';
import type { UserActivityResponse } from './types';

type UseGetUserActivityOptions<Override = UserActivityResponse> =
  UseQueryOption<UserActivityResponse, Override> & {
    page: number;
    pageLimit: number;
  };

export const useGetUserActivity = <Override = UserActivityResponse>(
  opts: UseGetUserActivityOptions<Override>,
): UseQueryResult<Override, ErrorMessage[] | ErrorMessage> => {
  const { page, pageLimit, key, useQueryConfig, apiConfig } = opts;

  const queryKey = key ?? ['user-activity', page, pageLimit];

  return useQuery<
    UserActivityResponse,
    ErrorMessage[] | ErrorMessage,
    Override
  >({
    queryKey,
    queryFn: () => getUserActivity(page, pageLimit, apiConfig),
    ...(useQueryConfig as QueryConfig<UserActivityResponse, Override>),
  });
};


