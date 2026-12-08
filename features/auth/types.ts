export type User = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = LoginInput & {
  name: string;
};
