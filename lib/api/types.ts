export type ApiResponse<T> = {
  ok: true;
  status: number;
  data: T;
};
