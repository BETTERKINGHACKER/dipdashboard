'use client';

import { useState } from 'react';
import QRCodeDisplay from './QRCodeDisplay';
import { RefreshCw, Copy, QrCode } from 'lucide-react';
import { generateQRCodeData, generateDeviceId } from '@/lib/utils';
import { useDeviceStore } from '@/stores/deviceStore';

export default function ESP32QRGenerator() {
  const [deviceId, setDeviceId] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const [location, setLocation] = useState('');
  const [generatedQR, setGeneratedQR] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const { addDeviceWithId } = useDeviceStore();

  const handleGenerate = () => {
    if (!deviceId.trim()) {
      alert('Please enter a Device ID');
      return;
    }
    
    const qrData = generateQRCodeData(deviceId.trim());
    setGeneratedQR(qrData);
  };

  const handleGenerateRandom = () => {
    const randomId = generateDeviceId();
    setDeviceId(randomId);
    const qrData = generateQRCodeData(randomId);
    setGeneratedQR(qrData);
  };

  const handleQuickSetup = () => {
    // Use the default ESP32 device ID that matches the code
    const defaultDeviceId = "esp32_water_sampler_1";
    setDeviceId(defaultDeviceId);
    setDeviceName("ESP32 Water Sampler");
    const qrData = generateQRCodeData(defaultDeviceId);
    setGeneratedQR(qrData);
  };

  const handleCopyDeviceId = () => {
    if (deviceId) {
      navigator.clipboard.writeText(deviceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyQRData = () => {
    if (generatedQR) {
      navigator.clipboard.writeText(generatedQR);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <QrCode className="w-6 h-6" />
          ESP32 QR Code Generator
        </h2>
        <p className="text-gray-600 text-sm mb-3">
          Generate a QR code for your ESP32 device. Print this QR code and attach it to your device, 
          then scan it with the dashboard to connect and start receiving telemetry data.
        </p>
        <button
          onClick={handleQuickSetup}
          className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
        >
          <QrCode className="w-5 h-5" />
          Quick Setup (Default ESP32 Device)
        </button>
        <p className="text-xs text-gray-500 mt-2 text-center">
          This will use the default device ID: <code className="bg-gray-100 px-1 rounded">esp32_water_sampler_1</code>
        </p>
      </div>

      <div className="space-y-4">
        {/* Device ID Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Device ID *
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={deviceId}
              onChange={(e) => setDeviceId(e.target.value)}
              placeholder="e.g., ESP32_DEVICE_001 or click Generate Random"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleGenerateRandom}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Random
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Use a unique identifier for your ESP32. This will be encoded in the QR code.
          </p>
        </div>

        {/* Device Name (Optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Device Name (Optional)
          </label>
          <input
            type="text"
            value={deviceName}
            onChange={(e) => setDeviceName(e.target.value)}
            placeholder="e.g., Pond A - Main Tank"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Location (Optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location (Optional)
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Main Aquaculture Site"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
        >
          <QrCode className="w-5 h-5" />
          Generate QR Code
        </button>

        {/* Device ID Display */}
        {deviceId && (
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 mb-1">Device ID:</p>
                <p className="text-sm font-mono text-gray-900 break-all">{deviceId}</p>
              </div>
              <button
                onClick={handleCopyDeviceId}
                className="flex items-center gap-1 px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs hover:bg-gray-300 transition-colors"
              >
                <Copy className="w-3 h-3" />
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        )}

        {/* Generated QR Code */}
        {generatedQR && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">QR Code Generated!</h3>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-blue-900 font-medium mb-2">QR Code Data:</p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-mono text-blue-800 break-all flex-1">{generatedQR}</p>
                  <button
                    onClick={handleCopyQRData}
                    className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200 transition-colors whitespace-nowrap"
                  >
                    <Copy className="w-3 h-3" />
                    Copy
                  </button>
                </div>
              </div>
            </div>
            <QRCodeDisplay
              qrData={generatedQR}
              deviceName={deviceName || deviceId}
            />
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 pt-6 border-t border-gray-200 bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">How to Use:</h3>
          <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
            <li>Enter your ESP32 Device ID (or generate a random one)</li>
            <li>Click &quot;Generate QR Code&quot; to create the QR code</li>
            <li>Download or print the QR code</li>
            <li>Attach the QR code to your ESP32 device</li>
            <li>In the dashboard, go to Devices tab → Click &quot;Add Device&quot;</li>
            <li>Scan the QR code with your camera or enter the Device ID manually</li>
            <li>Your ESP32 will be connected and ready to receive telemetry data!</li>
          </ol>
          {deviceId && generatedQR && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  // Use deviceId as sensorName to match ESP32/MQTT setup
                  addDeviceWithId(deviceId, deviceName || `ESP32 Device ${deviceId.slice(-6)}`, location, deviceId);
                  alert(`Device "${deviceId}" added to dashboard!\n\n⚠️ IMPORTANT: Update your ESP32 code:\nSet device_id = "${deviceId}"\n\nThis matches the sensor_name in the database.`);
                }}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Add This Device to Dashboard Now
              </button>
            </div>
          )}
        </div>

        {/* ESP32 Integration Info */}
        <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-yellow-900 mb-2">📡 ESP32 Integration Instructions:</h4>
          <p className="text-xs text-yellow-800 mb-2">
            After generating a QR code, update your ESP32 code with this Device ID:
          </p>
          <div className="bg-white rounded p-2 text-xs font-mono text-gray-800 mb-2">
            <div className="text-blue-600 font-semibold">const char* device_id = "{deviceId || 'YOUR_DEVICE_ID'}";</div>
          </div>
          <p className="text-xs text-yellow-800 mb-2">
            The ESP32 will send this deviceId in the MQTT payload. The server will use it as the sensor_name in the database.
          </p>
          <div className="bg-white rounded p-2 text-xs font-mono text-gray-800">
            <div className="text-gray-600 mb-1">MQTT Payload Format:</div>
            <div className="text-blue-600">{'{'} "deviceId": "{deviceId || 'YOUR_DEVICE_ID'}", "tempC": 25.5, "pH": 7.2, "NTU": 15.0 {'}'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

