"use client";
import Link from "next/link";

export default function SignUpForm() {
  return (
    <div className="w-full">
      <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Save your resumes and interview history.
      </p>

      <form className="mt-8 space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            required
            className="h-11 w-full rounded-xl border border-input bg-transparent px-4 text-sm outline-none transition-colors focus:border-foreground"
          />
        </div>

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
            placeholder="At least 8 characters"
            autoComplete="new-password"
            minLength={8}
            required
            className="h-11 w-full rounded-xl border border-input bg-transparent px-4 text-sm outline-none transition-colors focus:border-foreground"
          />
        </div>

        <button
          type="submit"
          className="h-11 w-full rounded-xl bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Create account
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-foreground hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
