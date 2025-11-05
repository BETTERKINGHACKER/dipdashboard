'use client';

import { useState } from 'react';
import { X, Camera, AlertCircle, QrCode, Type } from 'lucide-react';
import { useDeviceStore } from '@/stores/deviceStore';
import { parseQRCodeData } from '@/lib/utils';
import { Scanner, IDetectedBarcode } from '@yudiel/react-qr-scanner';

interface QRScannerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QRScanner({ isOpen, onClose }: QRScannerProps) {
  const [error, setError] = useState<string | null>(null);
  const [qrInput, setQrInput] = useState('');
  const [scanMode, setScanMode] = useState<'camera' | 'manual'>('camera');
  const { addDeviceWithId } = useDeviceStore();

  const handleQRScan = (detectedCodes: IDetectedBarcode[]) => {
    if (detectedCodes.length === 0) return;
    
    const result = detectedCodes[0].rawValue;
    setError(null);
    
    const deviceId = parseQRCodeData(result);
    
    if (!deviceId) {
      setError('Invalid QR code format. Please scan a valid device QR code.');
      return;
    }
    
    // Check if device already exists
    const { devices } = useDeviceStore.getState();
    if (devices.some(device => device.id === deviceId)) {
      setError('This device is already linked.');
      return;
    }
    
    // Add the device with the scanned device ID
    // Use deviceId as sensorName to match ESP32 MQTT payload and database sensor_name
    addDeviceWithId(deviceId, `Device ${deviceId.slice(-6)}`, 'Aquaculture Site', deviceId);
    
    // Show success message
    setTimeout(() => {
      alert(`✅ Device "${deviceId}" added successfully!\n\n📋 Next steps:\n1. Go to Devices tab\n2. Turn the device ON\n3. Go to Dashboard to view data`);
    }, 100);
    
    onClose();
  };

  const handleManualQR = () => {
    if (!qrInput.trim()) {
      setError('Please enter a QR code');
      return;
    }
    
    // Wrap the string in the detected codes format for manual entry
    const mockDetectedCode: IDetectedBarcode = {
      rawValue: qrInput.trim(),
      format: 'qr_code',
      boundingBox: new DOMRectReadOnly(),
      cornerPoints: [],
    };
    handleQRScan([mockDetectedCode]);
    setQrInput('');
  };

  const handleError = (error: unknown) => {
    console.error('QR Scanner error:', error);
    setError('Camera access denied or not available. Please use manual entry.');
    setScanMode('manual');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Scan Device QR Code</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-4">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}
          
          {/* Mode Toggle */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => {
                setScanMode('camera');
                setError(null);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors flex-1 ${
                scanMode === 'camera'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Camera className="w-4 h-4" />
              Camera
            </button>
            <button
              onClick={() => {
                setScanMode('manual');
                setError(null);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors flex-1 ${
                scanMode === 'manual'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Type className="w-4 h-4" />
              Manual
            </button>
          </div>

          <div className="space-y-4">
            {scanMode === 'camera' ? (
              <div className="w-full">
                <div className="relative w-full h-[300px] bg-gray-900 rounded-lg overflow-hidden">
                  <Scanner
                    onScan={handleQRScan}
                    onError={handleError}
                    constraints={{
                      facingMode: 'environment',
                    }}
                  />
                </div>
                <p className="text-sm text-gray-600 text-center mt-2">
                  Point your camera at a device QR code
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-full h-[200px] bg-gray-100 rounded-lg flex flex-col items-center justify-center">
                  <QrCode className="w-12 h-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 text-center mb-4">
                    Enter QR code manually
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    QR Code Data
                  </label>
                  <input
                    type="text"
                    value={qrInput}
                    onChange={(e) => setQrInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleManualQR()}
                    placeholder="Enter QR code data (e.g., AQUA_DEVICE_DEMO_DEVICE_1)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <button
                  onClick={handleManualQR}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Device
                </button>
              </div>
            )}
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            <p className="mb-2 font-medium">📱 Default Device QR Code:</p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
              <p className="font-mono text-xs text-blue-800 break-all">AQUA_DEVICE_esp32_water_sampler_1</p>
            </div>
            <p className="text-xs text-gray-500 mb-2">
              This is the default ESP32 device. Scan this QR code or enter it manually to connect.
            </p>
            <p className="mb-2 font-medium">Demo QR Codes for testing:</p>
            <ul className="list-disc list-inside space-y-1">
              <li className="font-mono text-xs">AQUA_DEVICE_DEMO_DEVICE_1</li>
              <li className="font-mono text-xs">AQUA_DEVICE_DEMO_DEVICE_2</li>
              <li className="font-mono text-xs">AQUA_DEVICE_DEMO_DEVICE_3</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
