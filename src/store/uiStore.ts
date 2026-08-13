'use client';

import { create } from 'zustand';
import { ToastMessage } from '@/data/types';
import { v4 as uuidv4 } from 'uuid';

export type ThemeMode = 'light' | 'dark';

interface UIState {
  // Theme
  themeMode: ThemeMode;
  toggleTheme: () => void;

  // Sidebar
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // Mobile
  mobileView: 'sidebar' | 'list' | 'thread';
  setMobileView: (view: 'sidebar' | 'list' | 'thread') => void;

  // Modals
  composeOpen: boolean;
  setComposeOpen: (open: boolean) => void;
  shortcutsModalOpen: boolean;
  setShortcutsModalOpen: (open: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  // Compose
  composeData: {
    to: string;
    subject: string;
    body: string;
    replyToThreadId?: string;
  };
  setComposeData: (data: Partial<UIState['composeData']>) => void;
  resetCompose: () => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  // Reply
  replyingToEmailId: string | null;
  setReplyingToEmailId: (id: string | null) => void;
}

const defaultComposeData = {
  to: '',
  subject: '',
  body: '',
  replyToThreadId: undefined,
};

export const useUIStore = create<UIState>((set) => ({
  // Theme
  themeMode: 'light',
  toggleTheme: () => set((state) => ({ themeMode: state.themeMode === 'light' ? 'dark' : 'light' })),

  sidebarCollapsed: false,
  toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

  mobileView: 'list',
  setMobileView: (view) => set({ mobileView: view }),

  composeOpen: false,
  setComposeOpen: (open) => set({ composeOpen: open }),
  shortcutsModalOpen: false,
  setShortcutsModalOpen: (open) => set({ shortcutsModalOpen: open }),
  settingsOpen: false,
  setSettingsOpen: (open) => set(state => {
    if (open) {
      setTimeout(() => {
        useUIStore.getState().addToast({ type: 'info', title: 'Settings', message: 'Settings menu coming soon!' });
      }, 0);
    }
    return { settingsOpen: open };
  }),
  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),

  composeData: { ...defaultComposeData },
  setComposeData: (data) =>
    set(state => ({
      composeData: { ...state.composeData, ...data },
    })),
  resetCompose: () => set({ composeData: { ...defaultComposeData } }),

  toasts: [],
  addToast: (toast) =>
    set(state => {
      const newToast: ToastMessage = { ...toast, id: uuidv4() };
      setTimeout(() => {
        useUIStore.getState().removeToast(newToast.id);
      }, toast.duration || 4000);
      return { toasts: [...state.toasts, newToast] };
    }),
  removeToast: (id) =>
    set(state => ({
      toasts: state.toasts.filter(t => t.id !== id),
    })),

  replyingToEmailId: null,
  setReplyingToEmailId: (id) => set({ replyingToEmailId: id }),
}));
