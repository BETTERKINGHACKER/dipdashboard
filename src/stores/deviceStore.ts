import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Device } from '@/types';
import { STORAGE_KEYS } from '@/lib/constants';
import { generateDeviceId, generateQRCodeData } from '@/lib/utils';

interface DeviceState {
  devices: Device[];
  activeDeviceId: string | null;
  isGlobalOn: boolean; // Master on/off switch
  
  // Actions
  addDevice: (name: string, location?: string) => void;
  addDeviceWithId: (deviceId: string, name: string, location?: string, sensorName?: string) => void;
  removeDevice: (deviceId: string) => void;
  setActiveDevice: (deviceId: string) => void;
  toggleDeviceStatus: (deviceId: string) => void;
  toggleGlobalStatus: () => void;
  updateDeviceOnlineStatus: (deviceId: string, isOnline: boolean) => void;
  getActiveDevice: () => Device | null;
  getActiveDevices: () => Device[]; // Devices that are currently on
}

export const useDeviceStore = create<DeviceState>()(
  persist(
    (set, get) => ({
      devices: [],
      activeDeviceId: null,
      isGlobalOn: false,

      addDevice: (name: string, location?: string) => {
        const deviceId = generateDeviceId();
        const newDevice: Device = {
          id: deviceId,
          name,
          sensorName: `SENSOR_${deviceId.slice(-6)}`,
          isOnline: true,
          isActive: false,
          lastSeen: new Date(Date.now()),
          location,
          qrCode: generateQRCodeData(deviceId),
        };

        set((state) => {
          const newDevices = [...state.devices, newDevice];
          const newActiveDeviceId = state.devices.length === 0 ? deviceId : state.activeDeviceId;
          
          return {
            devices: newDevices,
            activeDeviceId: newActiveDeviceId,
          };
        });
      },

      addDeviceWithId: (deviceId: string, name: string, location?: string, sensorName?: string) => {
        const newDevice: Device = {
          id: deviceId,
          name,
          // Use provided sensorName, or deviceId as fallback (for ESP32 compatibility)
          sensorName: sensorName || deviceId,
          isOnline: true,
          isActive: false,
          lastSeen: new Date(Date.now()),
          location,
          qrCode: generateQRCodeData(deviceId),
        };

        set((state) => {
          // Check if device already exists
          if (state.devices.some(device => device.id === deviceId)) {
            return state; // Don't add duplicate
          }
          
          const newDevices = [...state.devices, newDevice];
          const newActiveDeviceId = state.devices.length === 0 ? deviceId : state.activeDeviceId;
          
          return {
            devices: newDevices,
            activeDeviceId: newActiveDeviceId,
          };
        });
      },

      removeDevice: (deviceId: string) => {
        set((state) => {
          const newDevices = state.devices.filter(device => device.id !== deviceId);
          const newActiveDeviceId = state.activeDeviceId === deviceId 
            ? (newDevices.length > 0 ? newDevices[0].id : null)
            : state.activeDeviceId;
          
          return {
            devices: newDevices,
            activeDeviceId: newActiveDeviceId,
          };
        });
      },

      setActiveDevice: (deviceId: string) => {
        set({ activeDeviceId: deviceId });
      },

      toggleDeviceStatus: (deviceId: string) => {
        set((state) => ({
          devices: state.devices.map(device =>
            device.id === deviceId
              ? { ...device, isActive: !device.isActive }
              : device
          ),
        }));
      },

      toggleGlobalStatus: () => {
        set((state) => {
          const newStatus = !state.isGlobalOn;
          return {
            isGlobalOn: newStatus,
            devices: state.devices.map(device => ({
              ...device,
              isActive: newStatus,
            })),
          };
        });
      },

      updateDeviceOnlineStatus: (deviceId: string, isOnline: boolean) => {
        set((state) => ({
          devices: state.devices.map(device =>
            device.id === deviceId
              ? { ...device, isOnline, lastSeen: new Date(Date.now()) }
              : device
          ),
        }));
      },

      getActiveDevice: () => {
        const state = get();
        return state.devices.find(device => device.id === state.activeDeviceId) || null;
      },

      getActiveDevices: () => {
        const state = get();
        return state.devices.filter(device => device.isActive && device.isOnline);
      },
    }),
    {
      name: STORAGE_KEYS.DEVICES,
      partialize: (state) => ({
        devices: state.devices,
        activeDeviceId: state.activeDeviceId,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Convert string dates back to Date objects
          state.devices = state.devices.map(device => ({
            ...device,
            lastSeen: new Date(device.lastSeen),
          }));
        }
      },
    }
  )
);
