"use client";
import Link from "next/link";
import { useLogin } from "../api";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";

export default function SignInForm() {
  const router = useRouter();

  const { mutate, isPending, error } = useLogin();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    mutate(
      {
        email: String(form.get("email")),
        password: String(form.get("password")),
      },
      { onSuccess: () => router.push("/") },
    );
  };

  const loginErrorMessage = isAxiosError(error)
    ? error.response?.data?.error
    : null;

  return (
    <>
      <div className="w-full">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to continue your interview practice.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="h-11 w-full rounded-xl border border-input bg-transparent px-4 text-sm outline-none transition-colors focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              required
              className="h-11 w-full rounded-xl border border-input bg-transparent px-4 text-sm outline-none transition-colors focus:border-foreground"
            />
          </div>

          {typeof loginErrorMessage === "string" && (
            <span className="text-red-500 mb-2 flex w-full justify-center items-center">
              {loginErrorMessage}
            </span>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="disabled:opacity-65 h-11 w-full rounded-xl bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            {isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-foreground hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </>
  );
}
