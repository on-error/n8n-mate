export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  userId: string;
  email: string;
  name: string;
  accessToken: string;
};

export type UserDetailsResponse = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};


