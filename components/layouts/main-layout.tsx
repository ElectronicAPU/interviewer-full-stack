"use client";
import { Suspense } from "react";
import { useUIStore } from "@/store/ui-store";
import ThemeToggle from "../shared/theme-toggle";
import MobileHeader from "./mobile-header";
import Sidebar from "./sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mobileSidebarOpen = useUIStore((state) => state.mobileSidebarOpen);
  const closeMobileSidebar = useUIStore((state) => state.closeMobileSidebar);

  return (
    <>
      <div className="min-h-screen h-full w-full lg:flex lg:gap-4 lg:p-4">
        <MobileHeader />

        {mobileSidebarOpen && (
          <div
            onClick={closeMobileSidebar}
            aria-hidden
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          />
        )}

        <Suspense fallback={<div className="hidden w-72 lg:block" />}>
          <Sidebar />
        </Suspense>
        <ThemeToggle className="fixed right-4 top-4 z-50 hidden lg:block" />
        <main className="w-full p-4 lg:p-0">{children}</main>
      </div>
    </>
  );
}
