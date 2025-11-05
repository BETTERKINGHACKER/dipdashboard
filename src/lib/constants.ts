import { TelemetryThresholds, ChartTimeRange } from '@/types';

// Default thresholds for aquaculture monitoring
export const DEFAULT_THRESHOLDS: TelemetryThresholds = {
  temperature: {
    min: 15,
    max: 30,
    cautionMin: 18,
    cautionMax: 28,
  },
  ph: {
    min: 6.5,
    max: 8.5,
    cautionMin: 6.8,
    cautionMax: 8.2,
  },
  turbidity: {
    min: 0,
    max: 100,
    cautionMin: 5,
    cautionMax: 50,
  },
};

// Chart time range options
export const CHART_TIME_RANGES: ChartTimeRange[] = [
  { label: '1 Hour', hours: 1 },
  { label: '6 Hours', hours: 6 },
  { label: '24 Hours', hours: 24 },
  { label: '7 Days', hours: 168 },
];

// Realistic ranges for data generation
export const DATA_RANGES = {
  temperature: { min: 15, max: 30, variation: 2 },
  ph: { min: 6.5, max: 8.5, variation: 0.3 },
  turbidity: { min: 0, max: 100, variation: 10 },
};

// Storage keys for localStorage
export const STORAGE_KEYS = {
  DEVICES: 'aquaculture_devices',
  TELEMETRY: 'aquaculture_telemetry',
  SETTINGS: 'aquaculture_settings',
  ACTIVE_DEVICE: 'aquaculture_active_device',
};

// App configuration
export const APP_CONFIG = {
  REFRESH_INTERVAL: 5000, // 5 seconds
  MAX_TELEMETRY_HISTORY: 1000, // Keep last 1000 readings per device
  QR_CODE_PREFIX: 'AQUA_DEVICE_',
};
