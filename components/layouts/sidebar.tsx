"use client";
import { useUIStore } from "@/store/ui-store";
import { PanelLeftClose, PanelRightClose } from "lucide-react";
import { cn } from "@/lib/utils";
import { SIDEBAR_ITEMS } from "@/config/sidebar-items";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../shared/logo";

export default function Sidebar() {
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const collapsed = useUIStore((state) => state.sidebarOpen);

  const pathname = usePathname();

  return (
    <>
      <div
        className={cn(
          "rounded-2xl bg-sidebar border border-sidebar-border p-2",
          collapsed ? "w-16" : "w-72",
        )}
      >
        <div
          className={cn(
            "flex gap-4 justify-between items-center",
            collapsed ? "flex-col" : "flex-row",
          )}
        >
          <span>
            <Logo onDark={false} />
          </span>
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="text-muted-foreground text-sm"
          >
            {collapsed ? (
              <PanelRightClose size={20} />
            ) : (
              <PanelLeftClose size={20} />
            )}
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {SIDEBAR_ITEMS.map((item, id) => (
            <div key={id}>
              <p className="text-muted-foreground text-sm">{item.title}</p>
              <div className="flex flex-col text-sm">
                {item.children.length > 0 &&
                  item.children.map((childItem, childKey) => {
                    const Icon = childItem.icon;

                    return (
                      <Link
                        key={childKey}
                        href={childItem.route}
                        className={cn(
                          "p-2 rounded-xl flex items-center gap-1 mt-1",
                          pathname === childItem.route
                            ? "bg-accent text-accent-foreground"
                            : "hover:bg-sub-card",
                        )}
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 " />}{" "}
                        {childItem.label}
                      </Link>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
