import { axiosClient } from '@/lib/api-client';
import type {
    UpdateFlashcardStatusPayload,
    UpdateFlashcardStatusResponse,
} from './types';

export const patchFlashcardStatus = (
  payload: UpdateFlashcardStatusPayload,
): Promise<UpdateFlashcardStatusResponse> => {
  return axiosClient
    .patch<UpdateFlashcardStatusResponse>(`/flashcards/${payload.flashcardId}`, {
      status: payload.status,
    })
    .then((res) => res.data);
};


