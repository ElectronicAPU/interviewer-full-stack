export type AuthConfig = {
  minPasswordLength: number;
  tokenDays: number;
};

export const authConfig: AuthConfig = {
  minPasswordLength: 8,
  tokenDays: 7,
};
