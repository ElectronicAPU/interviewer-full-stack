export type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

export type LoginInput = Omit<RegisterInput, "name">;
