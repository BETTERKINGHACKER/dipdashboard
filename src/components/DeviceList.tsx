'use client';

import { useState } from 'react';
import { 
  Smartphone, 
  Power, 
  PowerOff, 
  Trash2, 
  MoreVertical,
  QrCode
} from 'lucide-react';
import { useDeviceStore } from '@/stores/deviceStore';
import { formatDate } from '@/lib/utils';
import QRCodeDisplay from './QRCodeDisplay';
import { Device } from '@/types';

interface DeviceListProps {
  onScanQR: () => void;
}

export default function DeviceList({ onScanQR }: DeviceListProps) {
  const { 
    devices, 
    activeDeviceId, 
    isGlobalOn,
    setActiveDevice, 
    toggleDeviceStatus, 
    toggleGlobalStatus,
    removeDevice 
  } = useDeviceStore();
  
  const [expandedDevice, setExpandedDevice] = useState<string | null>(null);
  const [qrCodeDevice, setQrCodeDevice] = useState<string | null>(null);

  const getDeviceStatusColor = (device: Device) => {
    if (!device.isOnline) return 'text-gray-500';
    if (device.isActive) return 'text-green-500';
    return 'text-yellow-500';
  };

  const getDeviceStatusText = (device: Device) => {
    if (!device.isOnline) return 'Offline';
    if (device.isActive) return 'Active';
    return 'Inactive';
  };

  return (
    <div className="space-y-4">
      {/* Global Controls */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Device Control</h2>
          <button
            onClick={onScanQR}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <QrCode className="w-4 h-4" />
            Add Device
          </button>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Global Control</h3>
            <p className="text-sm text-gray-600">
              Turn all devices on/off simultaneously
            </p>
          </div>
          <button
            onClick={toggleGlobalStatus}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              isGlobalOn
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {isGlobalOn ? (
              <>
                <Power className="w-4 h-4" />
                All On
              </>
            ) : (
              <>
                <PowerOff className="w-4 h-4" />
                All Off
              </>
            )}
          </button>
        </div>
      </div>

      {/* Device List */}
      {devices.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
          <Smartphone className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Devices Linked</h3>
          <p className="text-gray-600 mb-4">
            Scan a QR code to link your first aquaculture monitoring device
          </p>
          <button
            onClick={onScanQR}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Scan QR Code
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {devices.map((device) => (
            <div
              key={device.id}
              className={`bg-white rounded-lg shadow-sm border p-4 transition-all ${
                activeDeviceId === device.id ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Smartphone className="w-8 h-8 text-gray-600" />
                    <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                      device.isOnline ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{device.name}</h3>
                    <p className="text-sm text-gray-600">{device.sensorName}</p>
                    {device.location && (
                      <p className="text-xs text-gray-500">{device.location}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className={`text-sm font-medium ${getDeviceStatusColor(device)}`}>
                      {getDeviceStatusText(device)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatDate(device.lastSeen)}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setActiveDevice(device.id)}
                      className={`px-3 py-1 text-xs rounded-full transition-colors ${
                        activeDeviceId === device.id
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {activeDeviceId === device.id ? 'Active' : 'Select'}
                    </button>
                    
                    <button
                      onClick={() => setExpandedDevice(
                        expandedDevice === device.id ? null : device.id
                      )}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Expanded Device Details */}
              {expandedDevice === device.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Device Info</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p><span className="font-medium">ID:</span> {device.id}</p>
                        <p><span className="font-medium">Sensor:</span> {device.sensorName}</p>
                        <p><span className="font-medium">QR Code:</span> {device.qrCode}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Controls</h4>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => {
                            toggleDeviceStatus(device.id);
                            // Give user feedback
                            const newStatus = !device.isActive;
                            console.log(`Device ${device.id} ${newStatus ? 'turned ON' : 'turned OFF'}`);
                          }}
                          className={`flex items-center gap-1 px-3 py-1 text-xs rounded-lg transition-colors ${
                            device.isActive
                              ? 'bg-green-100 text-green-700 hover:bg-green-200'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {device.isActive ? (
                            <>
                              <PowerOff className="w-3 h-3" />
                              Turn Off
                            </>
                          ) : (
                            <>
                              <Power className="w-3 h-3" />
                              Turn On
                            </>
                          )}
                        </button>
                        
                        <button
                          onClick={() => setQrCodeDevice(device.id)}
                          className="flex items-center gap-1 px-3 py-1 text-xs rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                        >
                          <QrCode className="w-3 h-3" />
                          Show QR
                        </button>
                        
                        <button
                          onClick={() => removeDevice(device.id)}
                          className="flex items-center gap-1 px-3 py-1 text-xs rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* QR Code Display Modal */}
      {qrCodeDevice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="max-w-md w-full mx-4">
            <QRCodeDisplay
              qrData={devices.find(d => d.id === qrCodeDevice)?.qrCode || ''}
              deviceName={devices.find(d => d.id === qrCodeDevice)?.name}
              onClose={() => setQrCodeDevice(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
