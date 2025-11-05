// Device and Telemetry Types for Aquaculture Dashboard

export interface Device {
  id: string;
  name: string;
  sensorName: string;
  isOnline: boolean;
  isActive: boolean; // Whether device is collecting data
  lastSeen: Date;
  location?: string;
  qrCode: string;
}

export interface TelemetryReading {
  id: string;
  sensorName: string;
  temperature: number; // Celsius
  ph: number; // pH scale 0-14
  turbidity: number; // NTU (Nephelometric Turbidity Units)
  timestamp: Date;
}

export interface TelemetryThresholds {
  temperature: {
    min: number;
    max: number;
    cautionMin: number;
    cautionMax: number;
  };
  ph: {
    min: number;
    max: number;
    cautionMin: number;
    cautionMax: number;
  };
  turbidity: {
    min: number;
    max: number;
    cautionMin: number;
    cautionMax: number;
  };
}

export type AlertLevel = 'SAFE' | 'CAUTION' | 'DANGER';

export interface DeviceStatus {
  deviceId: string;
  alertLevel: AlertLevel;
  temperature: {
    value: number;
    status: AlertLevel;
  };
  ph: {
    value: number;
    status: AlertLevel;
  };
  turbidity: {
    value: number;
    status: AlertLevel;
  };
  lastUpdate: Date;
}

export interface ChartTimeRange {
  label: string;
  hours: number;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  autoRefresh: boolean;
  refreshInterval: number; // seconds
  defaultTimeRange: ChartTimeRange;
  thresholds: TelemetryThresholds;
}

export interface CSVExportData {
  deviceId: string;
  startDate: Date;
  endDate: Date;
  readings: TelemetryReading[];
}
