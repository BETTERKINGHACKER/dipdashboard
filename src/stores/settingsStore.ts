import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppSettings, TelemetryThresholds } from '@/types';
import { STORAGE_KEYS, DEFAULT_THRESHOLDS, CHART_TIME_RANGES } from '@/lib/constants';

interface SettingsState extends AppSettings {
  // Actions
  updateTheme: (theme: 'light' | 'dark') => void;
  updateAutoRefresh: (autoRefresh: boolean) => void;
  updateRefreshInterval: (interval: number) => void;
  updateDefaultTimeRange: (timeRange: { label: string; hours: number }) => void;
  updateThresholds: (thresholds: Partial<TelemetryThresholds>) => void;
  resetToDefaults: () => void;
}

const defaultSettings: AppSettings = {
  theme: 'light',
  autoRefresh: true,
  refreshInterval: 5,
  defaultTimeRange: CHART_TIME_RANGES[1], // 6 hours
  thresholds: DEFAULT_THRESHOLDS,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,

      updateTheme: (theme) => set({ theme }),

      updateAutoRefresh: (autoRefresh) => set({ autoRefresh }),

      updateRefreshInterval: (refreshInterval) => set({ refreshInterval }),

      updateDefaultTimeRange: (defaultTimeRange) => set({ defaultTimeRange }),

      updateThresholds: (newThresholds) => set((state) => ({
        thresholds: { ...state.thresholds, ...newThresholds },
      })),

      resetToDefaults: () => set(defaultSettings),
    }),
    {
      name: STORAGE_KEYS.SETTINGS,
    }
  )
);
