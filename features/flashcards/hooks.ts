import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { patchFlashcardStatus } from './api';
import type {
    UpdateFlashcardStatusPayload,
    UpdateFlashcardStatusResponse,
} from './types';

export const useUpdateFlashcardStatus = (
  opts?: MutationConfig<
    UpdateFlashcardStatusResponse,
    UpdateFlashcardStatusPayload
  >,
): UseMutationResult<
  UpdateFlashcardStatusResponse,
  AxiosErrorResponse,
  UpdateFlashcardStatusPayload,
  unknown
> => {
  const { ...mutationConfig } = opts ?? {};

  return useMutation<
    UpdateFlashcardStatusResponse,
    AxiosErrorResponse,
    UpdateFlashcardStatusPayload
  >({
    mutationFn: (payload) => patchFlashcardStatus(payload),
    ...mutationConfig,
  });
};


