export function readText(value: unknown): string {
  return String(value || "").trim();
}
