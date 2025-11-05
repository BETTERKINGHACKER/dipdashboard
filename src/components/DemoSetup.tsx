'use client';

import { useState } from 'react';
import { useDeviceStore } from '@/stores/deviceStore';
import { generateDemoDevices, generateDemoQRCodes } from '@/lib/demoData';
import { Play, Trash2 } from 'lucide-react';
import QRCodeDisplay from './QRCodeDisplay';

export default function DemoSetup() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showQRCode, setShowQRCode] = useState<string | null>(null);
  const { devices, addDevice, removeDevice } = useDeviceStore();
  const demoDevices = generateDemoDevices();
  const demoQRCodes = generateDemoQRCodes();

  const addDemoDevice = (device: { name: string; location?: string }) => {
    addDevice(device.name, device.location);
  };

  const clearAllDevices = () => {
    devices.forEach(device => removeDevice(device.id));
  };

  if (devices.length > 0) return null; // Hide if devices already exist

  return (
    <>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-blue-900">Demo Mode</h3>
            <p className="text-sm text-blue-700">
              No devices linked yet. Add demo devices to test the dashboard.
            </p>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {isExpanded ? 'Hide' : 'Show'} Options
          </button>
        </div>

        {isExpanded && (
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-2">Quick Setup</h4>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => demoDevices.forEach(addDemoDevice)}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  <Play className="w-4 h-4" />
                  Add All Demo Devices
                </button>
                <button
                  onClick={clearAllDevices}
                  className="flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear All
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-2">Individual Devices</h4>
              <div className="space-y-2">
                {demoDevices.map((device, index) => (
                  <div key={device.id} className="flex items-center justify-between bg-white rounded-lg p-3">
                    <div>
                      <div className="font-medium text-sm">{device.name}</div>
                      <div className="text-xs text-gray-600">{device.location}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowQRCode(demoQRCodes[index])}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200 transition-colors"
                      >
                        View QR
                      </button>
                      <button
                        onClick={() => addDemoDevice(device)}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-100 rounded-lg p-3">
              <h4 className="text-sm font-medium text-blue-900 mb-2">QR Code Testing</h4>
              <p className="text-xs text-blue-800 mb-2">
                Click &quot;View QR&quot; to see QR codes or scan them with your camera:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {demoQRCodes.map((qrCode, index) => (
                  <button
                    key={index}
                    onClick={() => setShowQRCode(qrCode)}
                    className="text-xs font-mono text-blue-700 bg-white rounded px-2 py-1 hover:bg-blue-50 transition-colors text-left"
                  >
                    {qrCode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QR Code Display Modal */}
      {showQRCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="max-w-md w-full mx-4">
            <QRCodeDisplay
              qrData={showQRCode}
              deviceName="Demo Device"
              onClose={() => setShowQRCode(null)}
            />
          </div>
        </div>
      )}
    </>
  );
}

