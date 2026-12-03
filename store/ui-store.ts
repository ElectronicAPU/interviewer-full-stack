import { create } from "zustand";

type ModalName = "open-settings" | "upload-resume" | null;

export type UIStates = {
  sidebarOpen: boolean;
  toggleSidebar: () => void;

  mobileSidebarOpen: boolean;
  openMobileSidebar: () => void;
  closeMobileSidebar: () => void;

  modal: ModalName;
  openModal: (name: Exclude<ModalName, null>) => void;
  closeModal: () => void;
};

export const useUIStore = create<UIStates>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  mobileSidebarOpen: false,
  openMobileSidebar: () => set({ mobileSidebarOpen: true }),
  closeMobileSidebar: () => set({ mobileSidebarOpen: false }),

  modal: null,
  openModal: (name) => set({ modal: name }),
  closeModal: () => set({ modal: null }),
}));
