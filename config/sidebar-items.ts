import { FileUser, type LucideIcon, SquarePen } from "lucide-react";

export type SidebarChildren = {
  label: string;
  icon?: LucideIcon;
  chatId?: number,
  route: string;
};

export type SidebarType = {
  title: string;
  children: SidebarChildren[];
};

export const SIDEBAR_ITEMS: SidebarType[] = [
  {
    title: "New Chat",
    children: [{ label: "New Chat", icon: SquarePen, route: "/" }],
  },
  {
    title: "Tools",
    children: [
      { label: "Upload Resume", icon: FileUser, route: "/resume" },
    ],
  },
  {
    title: "Recents",
    children: [
      { label: "Chat 1", chatId: 1, route: "/chat/1" },
      { label: "Chat 2", chatId: 2, route: "/chat/2" },
      { label: "Chat 3", chatId: 3, route: "/chat/3" },
    ],
  },
];
