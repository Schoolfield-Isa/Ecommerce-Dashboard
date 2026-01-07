
import { create } from 'zustand';
import { AppRoute } from '../types';

interface UIState {
  activeRoute: AppRoute;
  sidebarCollapsed: boolean;
  dateRange: { start: Date; end: Date };
  isDarkMode: boolean;
  setActiveRoute: (route: AppRoute) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setDateRange: (range: { start: Date; end: Date }) => void;
  toggleDarkMode: () => void;
}

export const useStore = create<UIState>((set) => ({
  activeRoute: AppRoute.DASHBOARD,
  sidebarCollapsed: false,
  dateRange: {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date(),
  },
  // Set default state to dark mode as requested
  isDarkMode: true,
  setActiveRoute: (route) => set({ activeRoute: route }),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setDateRange: (dateRange) => set({ dateRange }),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));
