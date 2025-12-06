export type FlashcardStatus = 'new' | 'learning' | 'mastered';

export type UpdateFlashcardStatusPayload = {
  flashcardId: string;
  status: FlashcardStatus;
};

export type UpdateFlashcardStatusResponse = {
  flashcardId: string;
  status: FlashcardStatus;
  updatedAt: string;
};


