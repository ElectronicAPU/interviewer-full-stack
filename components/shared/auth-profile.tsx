"use client";
import { useAuthStore } from "@/store/auth-store";
import { useUIStore } from "@/store/ui-store";
import { ChevronsUpDown, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function AuthProfile() {
  const status = useAuthStore((state) => state.status);
  const collapsed = useUIStore((s) => s.sidebarOpen);

  return (
    <>
      {status === "loading" ? (
        <Skeleton />
      ) : status === "authenticated" ? (
        <button
          type="button"
          className={cn(
            "mt-3 flex items-center gap-3 rounded-xl border border-sidebar-border p-2 text-left transition-colors hover:bg-sub-card",
            collapsed && "justify-center border-transparent",
          )}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            G
          </span>
          {!collapsed && (
            <>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  Guest
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  Free plan
                </span>
              </span>
              <ChevronsUpDown className="size-4 text-muted-foreground" />
            </>
          )}
        </button>
      ) : collapsed ? (
        <Link
          href="/sign-in"
          aria-label="Sign in"
          className="mt-3 flex h-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-sub-card hover:text-foreground"
        >
          <LogIn className="size-[18px]" />
        </Link>
      ) : (
        <div className="mt-3 rounded-xl border border-sidebar-border bg-sub-card p-3">
          <p className="text-sm font-medium">Save your progress</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Sign in to keep your resumes and interview history.
          </p>
          <div className="mt-3 flex gap-2">
            <Link
              href="/sign-in"
              className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-foreground text-xs font-medium text-background transition-opacity hover:opacity-90"
            >
              <LogIn className="size-3.5" />
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="flex h-8 flex-1 items-center justify-center rounded-lg border border-sidebar-border bg-card text-xs font-medium transition-colors hover:border-foreground/20"
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export function Skeleton() {
  return (
    <div className="mt-3 flex items-center gap-3 rounded-xl border border-sidebar-border p-2 animate-pulse">
      <div className="size-8 shrink-0 rounded-full bg-sub-card" />
      <div className="h-3 w-24 rounded bg-sub-card" />
    </div>
  );
}
