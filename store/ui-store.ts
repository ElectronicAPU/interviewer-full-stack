import { create } from "zustand";

type ModalName = "open-settings" | null;

export type UIStates = {
  sidebarOpen: boolean;
  toggleSidebar: () => void;

  modal: ModalName;
  openModal: (name: Exclude<ModalName, null>) => void;
};

export const useUIStore = create<UIStates>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  modal: null,
  openModal: (name) => set({ modal: name }),
}));
