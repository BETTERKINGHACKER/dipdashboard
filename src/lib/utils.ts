import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { AlertLevel, TelemetryReading } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Generate realistic telemetry data
export function generateTelemetryReading(
  sensorName: string,
  previousReading?: TelemetryReading
): TelemetryReading {
  const now = new Date(Date.now());
  
  // Generate temperature with gradual changes
  const tempBase = previousReading?.temperature || 22;
  const tempVariation = (Math.random() - 0.5) * 2; // ±1°C variation
  const temperature = Math.max(15, Math.min(30, tempBase + tempVariation));
  
  // Generate pH with gradual changes
  const phBase = previousReading?.ph || 7.2;
  const phVariation = (Math.random() - 0.5) * 0.2; // ±0.1 pH variation
  const ph = Math.max(6.5, Math.min(8.5, phBase + phVariation));
  
  // Generate turbidity with more variation
  const turbBase = previousReading?.turbidity || 15;
  const turbVariation = (Math.random() - 0.5) * 10; // ±5 NTU variation
  const turbidity = Math.max(0, Math.min(100, turbBase + turbVariation));
  
  return {
    id: `${sensorName}_${now.getTime()}`,
    sensorName,
    temperature: Math.round(temperature * 100) / 100,
    ph: Math.round(ph * 100) / 100,
    turbidity: Math.round(turbidity * 100) / 100,
    timestamp: now,
  };
}

// Determine alert level based on thresholds
export function getAlertLevel(
  value: number,
  thresholds: { min: number; max: number; cautionMin: number; cautionMax: number }
): AlertLevel {
  if (value < thresholds.min || value > thresholds.max) {
    return 'DANGER';
  }
  if (value < thresholds.cautionMin || value > thresholds.cautionMax) {
    return 'CAUTION';
  }
  return 'SAFE';
}

// Get alert level color classes
export function getAlertColor(level: AlertLevel): string {
  switch (level) {
    case 'SAFE':
      return 'text-green-600 bg-green-100';
    case 'CAUTION':
      return 'text-yellow-600 bg-yellow-100';
    case 'DANGER':
      return 'text-red-600 bg-red-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
}

// Get alert level icon
export function getAlertIcon(level: AlertLevel): string {
  switch (level) {
    case 'SAFE':
      return '✅';
    case 'CAUTION':
      return '⚠️';
    case 'DANGER':
      return '🚨';
    default:
      return '❓';
  }
}

// Format date for display
export function formatDate(date: Date | string): string {
  if (!date) {
    return 'Invalid Date';
  }
  
  // Convert string to Date if needed
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }
  
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateObj);
}

// Format date for CSV export
export function formatDateForCSV(date: Date | string): string {
  if (!date) {
    return 'Invalid Date';
  }
  
  // Convert string to Date if needed
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }
  
  return dateObj.toISOString();
}

// Generate CSV content
export function generateCSV(readings: TelemetryReading[]): string {
  const headers = ['Timestamp', 'Sensor Name', 'Temperature (°C)', 'pH', 'Turbidity (NTU)'];
  const rows = readings.map(reading => [
    formatDateForCSV(reading.timestamp),
    reading.sensorName,
    reading.temperature.toString(),
    reading.ph.toString(),
    reading.turbidity.toString(),
  ]);
  
  return [headers, ...rows].map(row => row.join(',')).join('\n');
}

// Download CSV file
export function downloadCSV(csvContent: string, filename: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Generate QR code data for device
export function generateQRCodeData(deviceId: string): string {
  return `AQUA_DEVICE_${deviceId}`;
}

// Parse QR code data
export function parseQRCodeData(qrData: string): string | null {
  if (qrData.startsWith('AQUA_DEVICE_')) {
    return qrData.replace('AQUA_DEVICE_', '');
  }
  return null;
}

// Generate device ID
export function generateDeviceId(): string {
  return `DEV_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Filter readings by time range
export function filterReadingsByTimeRange(
  readings: TelemetryReading[],
  hours: number
): TelemetryReading[] {
  const cutoffTime = new Date(Date.now() - hours * 60 * 60 * 1000);
  return readings.filter(reading => reading.timestamp >= cutoffTime);
}
