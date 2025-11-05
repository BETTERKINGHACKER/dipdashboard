import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TelemetryReading, DeviceStatus, AlertLevel } from '@/types';
import { STORAGE_KEYS, DEFAULT_THRESHOLDS, APP_CONFIG } from '@/lib/constants';
import { getAlertLevel, filterReadingsByTimeRange } from '@/lib/utils';
import { fetchTelemetryFromAPI } from '@/lib/api';
import { useDeviceStore } from './deviceStore';

interface TelemetryState {
  readings: TelemetryReading[];
  deviceStatuses: Record<string, DeviceStatus>;
  isFetching: boolean;
  fetchInterval: NodeJS.Timeout | null;
  lastFetchTime: Date | null;
  useRealData: boolean; // Toggle between real DB data and simulated data
  
  // Actions
  startDataFetching: () => void;
  stopDataFetching: () => void;
  fetchFromDatabase: (sensorName?: string) => Promise<void>;
  addReading: (reading: TelemetryReading) => void;
  getReadingsForDevice: (sensorName: string, hours?: number) => TelemetryReading[];
  getLatestReading: (sensorName: string) => TelemetryReading | null;
  getDeviceStatus: (sensorName: string) => DeviceStatus | null;
  clearOldReadings: () => void;
  clearAllReadings: () => void;
  setUseRealData: (useReal: boolean) => void;
}

export const useTelemetryStore = create<TelemetryState>()(
  persist(
    (set, get) => ({   
      readings: [],
      deviceStatuses: {},
      isFetching: false,
      fetchInterval: null,
      lastFetchTime: null,
      useRealData: true, // Default to real data

      // Fetch data from PostgreSQL database
      fetchFromDatabase: async (sensorName?: string) => {
        try {
          const { devices } = useDeviceStore.getState();
          const activeDevices = devices.filter(device => device.isActive && device.isOnline);
          
          if (activeDevices.length === 0 && !sensorName) return;

          // Fetch for all active devices or specific sensor
          const sensorsToFetch = sensorName 
            ? [sensorName]
            : activeDevices.map(device => device.sensorName);

          for (const sensor of sensorsToFetch) {
            try {
              // Fetch latest readings (last 24 hours)
              const readings = await fetchTelemetryFromAPI(sensor, 1000, 24);
              
              if (readings.length > 0) {
                // Update readings in store
                set((state) => {
                  // Remove old readings for this sensor and add new ones
                  const filteredReadings = state.readings.filter(
                    r => r.sensorName !== sensor
                  );
                  const updatedReadings = [...filteredReadings, ...readings];

                  // Update device statuses
                  const latestReading = readings[0]; // Most recent
                  const tempStatus = getAlertLevel(latestReading.temperature, DEFAULT_THRESHOLDS.temperature);
                  const phStatus = getAlertLevel(latestReading.ph, DEFAULT_THRESHOLDS.ph);
                  const turbStatus = getAlertLevel(latestReading.turbidity, DEFAULT_THRESHOLDS.turbidity);
                  
                  const overallStatus: AlertLevel = 
                    tempStatus === 'DANGER' || phStatus === 'DANGER' || turbStatus === 'DANGER' ? 'DANGER' :
                    tempStatus === 'CAUTION' || phStatus === 'CAUTION' || turbStatus === 'CAUTION' ? 'CAUTION' :
                    'SAFE';

                  const updatedStatuses = {
                    ...state.deviceStatuses,
                    [sensor]: {
                      deviceId: sensor,
                      alertLevel: overallStatus,
                      temperature: { value: latestReading.temperature, status: tempStatus },
                      ph: { value: latestReading.ph, status: phStatus },
                      turbidity: { value: latestReading.turbidity, status: turbStatus },
                      lastUpdate: latestReading.timestamp,
                    },
                  };

                  return {
                    readings: updatedReadings,
                    deviceStatuses: updatedStatuses,
                    lastFetchTime: new Date(),
                  };
                });
              }
            } catch (error: unknown) {
              const errorMessage = error instanceof Error ? error.message : 'Unknown error';
              console.error(`Error fetching data for sensor ${sensor}:`, errorMessage);
            }
          }
        } catch (error: unknown) {
          const errorMessage = error instanceof Error ? error.message : 'Unknown error';
          console.error('Error fetching from database:', errorMessage);
        }
      },

      startDataFetching: () => {
        const state = get();
        if (state.isFetching) return;

        // Fetch immediately
        state.fetchFromDatabase();

        // Then fetch periodically
        const interval = setInterval(() => {
          get().fetchFromDatabase();
        }, APP_CONFIG.REFRESH_INTERVAL);

        set({ isFetching: true, fetchInterval: interval });
      },

      stopDataFetching: () => {
        const state = get();
        if (state.fetchInterval) {
          clearInterval(state.fetchInterval);
        }
        set({ isFetching: false, fetchInterval: null });
      },

      setUseRealData: (useReal: boolean) => {
        set({ useRealData: useReal });
      },

      addReading: (...newReadings: TelemetryReading[]) => {
        set((state) => {
          const updatedReadings = [...state.readings, ...newReadings];
          
          // Keep only the most recent readings per device
          const readingsByDevice = updatedReadings.reduce((acc, reading) => {
            if (!acc[reading.sensorName]) {
              acc[reading.sensorName] = [];
            }
            acc[reading.sensorName].push(reading);
            return acc;
          }, {} as Record<string, TelemetryReading[]>);

          // Keep only the latest readings per device
          const filteredReadings = Object.values(readingsByDevice)
            .flatMap(deviceReadings => 
              deviceReadings
                .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                .slice(0, APP_CONFIG.MAX_TELEMETRY_HISTORY)
            );

          // Update device statuses
          const updatedStatuses = { ...state.deviceStatuses };
          newReadings.forEach(reading => {
            const deviceId = reading.sensorName;
            const tempStatus = getAlertLevel(reading.temperature, DEFAULT_THRESHOLDS.temperature);
            const phStatus = getAlertLevel(reading.ph, DEFAULT_THRESHOLDS.ph);
            const turbStatus = getAlertLevel(reading.turbidity, DEFAULT_THRESHOLDS.turbidity);
            
            // Overall alert level is the worst of all parameters
            const overallStatus: AlertLevel = 
              tempStatus === 'DANGER' || phStatus === 'DANGER' || turbStatus === 'DANGER' ? 'DANGER' :
              tempStatus === 'CAUTION' || phStatus === 'CAUTION' || turbStatus === 'CAUTION' ? 'CAUTION' :
              'SAFE';

            updatedStatuses[deviceId] = {
              deviceId,
              alertLevel: overallStatus,
              temperature: { value: reading.temperature, status: tempStatus },
              ph: { value: reading.ph, status: phStatus },
              turbidity: { value: reading.turbidity, status: turbStatus },
              lastUpdate: new Date(reading.timestamp.getTime()),
            };
          });

          return {
            readings: filteredReadings,
            deviceStatuses: updatedStatuses,
          };
        });
      },

      getReadingsForDevice: (sensorName: string, hours?: number) => {
        const state = get();
        const deviceReadings = state.readings.filter(reading => reading.sensorName === sensorName);
        
        if (hours) {
          return filterReadingsByTimeRange(deviceReadings, hours);
        }
        
        return deviceReadings;
      },

      getLatestReading: (sensorName: string) => {
        const state = get();
        const deviceReadings = state.readings.filter(reading => reading.sensorName === sensorName);
        return deviceReadings.length > 0 
          ? deviceReadings.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0]
          : null;
      },

      getDeviceStatus: (deviceId: string) => {
        const state = get();
        return state.deviceStatuses[deviceId] || null;
      },

      clearOldReadings: () => {
        set((state) => {
          const cutoffTime = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000); // 7 days
          const filteredReadings = state.readings.filter(reading => reading.timestamp >= cutoffTime);
          
          return { readings: filteredReadings };
        });
      },

      clearAllReadings: () => {
        set({ readings: [], deviceStatuses: {} });
      },
    }),
    {
      name: STORAGE_KEYS.TELEMETRY,
      partialize: (state) => ({
        readings: state.readings,
        deviceStatuses: state.deviceStatuses,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Convert string dates back to Date objects
          state.readings = state.readings.map(reading => ({
            ...reading,
            timestamp: new Date(reading.timestamp),
          }));
          
          // Convert device status dates
          Object.keys(state.deviceStatuses).forEach(deviceId => {
            const status = state.deviceStatuses[deviceId];
            state.deviceStatuses[deviceId] = {
              ...status,
              lastUpdate: new Date(status.lastUpdate),
            };
          });
        }
      },
    }
  )
);
