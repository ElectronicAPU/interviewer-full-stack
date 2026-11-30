"use client";
import { Suspense } from "react";
import ThemeToggle from "../shared/theme-toggle";
import Sidebar from "./sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex gap-4 p-4 min-h-screen h-full w-full">
        <Suspense fallback={<div className="w-72" />}>
          <Sidebar />
        </Suspense>
        <ThemeToggle />
        <main className="w-full">{children}</main>
      </div>
    </>
  );
}
