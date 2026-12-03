"use client";
import { useUIStore } from "@/store/ui-store";
import {
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SIDEBAR_ITEMS } from "@/config/sidebar-items";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../shared/logo";
import AuthProfile from "../shared/auth-profile";

export default function Sidebar() {
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const mobileSidebarOpen = useUIStore((state) => state.mobileSidebarOpen);
  const closeMobileSidebar = useUIStore((state) => state.closeMobileSidebar);
  const collapsed = useUIStore((state) => state.sidebarOpen) && !mobileSidebarOpen;

  const pathname = usePathname();

  return (
    <aside
      id="app-sidebar"
      className={cn(
        "fixed inset-y-2 left-2 z-50 flex w-72 shrink-0 flex-col rounded-2xl border border-sidebar-border bg-sidebar p-3 text-sidebar-foreground transition-transform duration-200",
        "lg:sticky lg:top-4 lg:bottom-auto lg:left-auto lg:z-auto lg:h-[calc(100vh-2rem)] lg:translate-x-0 lg:transition-[width]",
        mobileSidebarOpen ? "translate-x-0" : "-translate-x-[110%]",
        collapsed ? "lg:w-[4.25rem]" : "lg:w-72",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2",
          collapsed ? "flex-col" : "justify-between",
        )}
      >
        <Link
          href="/"
          onClick={closeMobileSidebar}
          aria-label={siteConfig.name}
          className="px-1"
        >
          {collapsed ? (
            <span className="grid size-9 place-items-center rounded-lg bg-accent text-base font-bold text-accent-foreground">
              {siteConfig.name.charAt(0)}
            </span>
          ) : (
            <Logo onDark={false} />
          )}
        </Link>
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sub-card hover:text-foreground lg:grid"
        >
          {collapsed ? (
            <PanelLeftOpen className="size-[18px]" />
          ) : (
            <PanelLeftClose className="size-[18px]" />
          )}
        </button>
        <button
          type="button"
          onClick={closeMobileSidebar}
          aria-label="Close menu"
          className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sub-card hover:text-foreground lg:hidden"
        >
          <X className="size-[18px]" />
        </button>
      </div>

      <Link
        href="/"
        onClick={closeMobileSidebar}
        title={collapsed ? "New interview" : undefined}
        className={cn(
          "mt-5 flex items-center gap-2 rounded-xl bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90",
          collapsed ? "size-10 justify-center self-center" : "h-10 px-3",
        )}
      >
        <Plus className="size-4" />
        {!collapsed && "New interview"}
      </Link>

      <nav className="no-scrollbar -mx-1 mt-6 flex-1 space-y-6 overflow-y-auto px-1">
        {SIDEBAR_ITEMS.filter((g) => !(collapsed && g.hideWhenCollapsed)).map(
          (group) => (
            <div key={group.title}>
              {!collapsed && (
                <p className="mb-1.5 px-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {group.title}
                </p>
              )}
              <ul className="space-y-0.5">
                {group.children.map((item) => {
                  const Icon = item.icon ?? MessageSquare;
                  const active = pathname === item.route;

                  return (
                    <li key={item.route}>
                      <Link
                        href={item.route}
                        onClick={closeMobileSidebar}
                        title={collapsed ? item.label : undefined}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg text-sm transition-colors",
                          collapsed
                            ? "size-10 justify-center mx-auto"
                            : "h-9 px-2",
                          active
                            ? "bg-accent font-medium text-accent-foreground"
                            : "text-muted-foreground hover:bg-sub-card hover:text-foreground",
                        )}
                      >
                        <Icon className="size-4 shrink-0" />
                        {!collapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ),
        )}
      </nav>

      <AuthProfile />
    </aside>
  );
}
