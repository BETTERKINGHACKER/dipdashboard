// API service for fetching telemetry data from PostgreSQL backend
import { TelemetryReading } from '@/types';

const API_BASE = '/api';

export interface TelemetryRow {
  id: number;
  sensor_name: string;
  temperature: number;
  ph: number;
  turbidity: number;
  timestamp: string | Date;
}

// Convert database row to TelemetryReading format
export function convertDbRowToReading(row: TelemetryRow): TelemetryReading {
  return {
    id: `db_${row.id}`,
    sensorName: row.sensor_name,
    temperature: row.temperature,
    ph: row.ph,
    turbidity: row.turbidity,
    timestamp: new Date(row.timestamp),
  };
}

// Fetch telemetry data from API
export async function fetchTelemetryFromAPI(
  sensorName?: string,
  limit: number = 1000,
  hours?: number
): Promise<TelemetryReading[]> {
  try {
    const params = new URLSearchParams();
    if (sensorName) params.append('sensorName', sensorName);
    params.append('limit', limit.toString());
    if (hours) params.append('hours', hours.toString());

    const response = await fetch(`${API_BASE}/telemetry?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.error || 'Failed to fetch telemetry data');
    }

    return result.data.map(convertDbRowToReading);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error fetching telemetry from API:', errorMessage);
    throw new Error(errorMessage);
  }
}

// Fetch latest reading for a sensor
export async function fetchLatestReading(sensorName: string): Promise<TelemetryReading | null> {
  try {
    const response = await fetch(`${API_BASE}/telemetry/latest?sensorName=${encodeURIComponent(sensorName)}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const result = await response.json();
    
    if (!result.success || !result.data) {
      return null;
    }

    return convertDbRowToReading(result.data);
  } catch (error: any) {
    console.error('Error fetching latest reading:', error);
    return null;
  }
}

// Fetch all sensor names
export async function fetchAllSensorNames(): Promise<string[]> {
  try {
    const response = await fetch(`${API_BASE}/sensors`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.error || 'Failed to fetch sensors');
    }

    return result.data || [];
  } catch (error: any) {
    console.error('Error fetching sensor names:', error);
    return [];
  }
}

// Check API health
export async function checkAPIHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/health`);
    const result = await response.json();
    return result.success && result.database === 'connected';
  } catch (error) {
    console.error('API health check failed:', error);
    return false;
  }
}

