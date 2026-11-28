import { ThemeProvider } from "next-themes";
import { QueryProvider } from "./query-provider";

export function Provider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        themes={["light", "dark", "dim"]}
        storageKey="interview-theme"
        disableTransitionOnChange={false}
      >
        <QueryProvider>{children}</QueryProvider>
      </ThemeProvider>
    </>
  );
}
