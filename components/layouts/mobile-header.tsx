"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useUIStore } from "@/store/ui-store";
import Logo from "../shared/logo";
import ThemeToggle from "../shared/theme-toggle";

export default function MobileHeader() {
  const mobileSidebarOpen = useUIStore((state) => state.mobileSidebarOpen);
  const openMobileSidebar = useUIStore((state) => state.openMobileSidebar);

  return (
    <div className="sticky top-0 z-40 p-3 pb-0 lg:hidden">
      <header className="flex h-14 items-center justify-between rounded-2xl border border-sidebar-border bg-sidebar/80 px-3 shadow-sm backdrop-blur">
        <Link href="/" aria-label={siteConfig.name} className="px-1">
          <Logo onDark={false} />
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={openMobileSidebar}
            aria-label="Open menu"
            aria-expanded={mobileSidebarOpen}
            aria-controls="app-sidebar"
            className="grid size-9 place-items-center rounded-lg bg-accent text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>
    </div>
  );
}
