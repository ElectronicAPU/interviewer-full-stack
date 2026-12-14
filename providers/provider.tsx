import { ThemeProvider } from "next-themes";
import { QueryProvider } from "./query-provider";
import AuthInit from "./auth-init";
import { Toaster } from "react-hot-toast";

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
        <AuthInit />
         <Toaster />
      </ThemeProvider>
    </>
  );
}
