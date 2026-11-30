export type ResultTypes<T = unknown> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: string };
