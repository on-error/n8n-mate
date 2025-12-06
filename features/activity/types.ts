export type UserActivityItem = {
  id: string;
  type: 'login' | 'quiz' | 'workflow';
  description: string;
  createdAt: string;
};

export type UserActivityResponse = {
  items: UserActivityItem[];
  page: number;
  pageLimit: number;
  totalPages: number;
};


