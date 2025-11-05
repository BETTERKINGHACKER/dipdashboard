import { Device } from '@/types';
import { generateDeviceId, generateQRCodeData } from '@/lib/utils';

// Generate demo devices for testing
export function generateDemoDevices(): Device[] {
  const now = Date.now();
  return [
    {
      id: generateDeviceId(),
      name: 'Pond A - Main Tank',
      sensorName: 'SENSOR_POND_A',
      isOnline: true,
      isActive: false,
      lastSeen: new Date(now),
      location: 'Main Aquaculture Site',
      qrCode: generateQRCodeData('DEMO_DEVICE_1'),
    },
    {
      id: generateDeviceId(),
      name: 'Pond B - Nursery',
      sensorName: 'SENSOR_POND_B',
      isOnline: true,
      isActive: false,
      lastSeen: new Date(now),
      location: 'Nursery Section',
      qrCode: generateQRCodeData('DEMO_DEVICE_2'),
    },
    {
      id: generateDeviceId(),
      name: 'Pond C - Grow-out',
      sensorName: 'SENSOR_POND_C',
      isOnline: false,
      isActive: false,
      lastSeen: new Date(now - 2 * 60 * 60 * 1000), // 2 hours ago
      location: 'Grow-out Area',
      qrCode: generateQRCodeData('DEMO_DEVICE_3'),
    },
  ];
}

// Generate demo QR codes for testing
export function generateDemoQRCodes(): string[] {
  return [
    'AQUA_DEVICE_DEMO_DEVICE_1',
    'AQUA_DEVICE_DEMO_DEVICE_2',
    'AQUA_DEVICE_DEMO_DEVICE_3',
  ];
}
