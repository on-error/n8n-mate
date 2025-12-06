import type {
    QueryKey,
    UseMutationOptions,
    UseQueryOptions,
} from '@tanstack/react-query';
import type { AxiosError, AxiosRequestConfig } from 'axios';

declare global {
  type ErrorMessage = {
    code: number | null;
    message: string;
  };

  type AxiosErrorResponse = AxiosError<ErrorMessage | ErrorMessage[], unknown>;

  type QueryConfig<
    Response,
    Override = Response,
    Error = ErrorMessage[] | ErrorMessage
  > = Omit<
    UseQueryOptions<Response, Error, Override>,
    'queryKey' | 'queryFn'
  >;

  type MutationConfig<
    Response,
    Payload = unknown,
    Error = ErrorMessage[] | ErrorMessage
  > = Omit<
    UseMutationOptions<Response, AxiosError<Error>, Payload>,
    'mutationFn'
  >;

  type UseQueryOption<Response, Override = Response> = {
    key?: QueryKey;
    useQueryConfig?: QueryConfig<Response, Override>;
    apiConfig?: AxiosRequestConfig;
    id?: string;
  };
}

export { };


