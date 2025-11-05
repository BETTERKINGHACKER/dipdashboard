'use client';

import { useEffect, useState } from 'react';
import { useDeviceStore } from '@/stores/deviceStore';
import { useTelemetryStore } from '@/stores/telemetryStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { CHART_TIME_RANGES } from '@/lib/constants';
import { ChartTimeRange } from '@/types';
import KPICard from './KPICard';
import TelemetryChart from './TelemetryChart';
import DataTable from './DataTable';

interface DashboardProps {
  onScanQR: () => void;
}

export default function Dashboard({ onScanQR }: DashboardProps) {
  const { 
    devices, 
    activeDeviceId, 
    isGlobalOn,
    getActiveDevice,
    getActiveDevices 
  } = useDeviceStore();
  
  const { 
    readings,
    deviceStatuses,
    startDataFetching,
    stopDataFetching,
    getReadingsForDevice,
    getLatestReading,
    getDeviceStatus
  } = useTelemetryStore();
  
  const { defaultTimeRange } = useSettingsStore();
  
  const [selectedTimeRange, setSelectedTimeRange] = useState<ChartTimeRange>(defaultTimeRange);
  const [showDataTable, setShowDataTable] = useState(false);

  const activeDevice = getActiveDevice();
  const activeDevices = getActiveDevices();
  const deviceStatus = activeDevice ? getDeviceStatus(activeDevice.sensorName) : null;
  const latestReading = activeDevice ? getLatestReading(activeDevice.sensorName) : null;
  const deviceReadings = activeDevice ? getReadingsForDevice(activeDevice.sensorName) : [];

  // Start/stop data fetching from database based on global status and active devices
  useEffect(() => {
    const hasActiveDevices = activeDevices.length > 0;
    const shouldFetch = isGlobalOn && hasActiveDevices;
    
    console.log('Dashboard useEffect - isGlobalOn:', isGlobalOn, 'activeDevices:', activeDevices.length, 'shouldFetch:', shouldFetch);
    
    if (shouldFetch) {
      console.log('✅ Starting data fetching from database...');
      startDataFetching();
    } else {
      console.log('⏸️ Stopping data fetching (device off or no active devices)...');
      stopDataFetching();
    }
    
    // Cleanup on unmount or when dependencies change
    return () => {
      if (!shouldFetch) {
        stopDataFetching();
      }
    };
  }, [isGlobalOn, activeDevices.length, startDataFetching, stopDataFetching]);

  // Handle device switching
  useEffect(() => {
    if (devices.length > 0 && !activeDeviceId) {
      useDeviceStore.getState().setActiveDevice(devices[0].id);
    }
  }, [devices, activeDeviceId]);

  if (devices.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Welcome to Aquaculture Dashboard</h2>
          <p className="text-gray-600 mb-6">
            Get started by linking your first aquaculture monitoring device using the QR code scanner.
          </p>
          <button
            onClick={onScanQR}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Scan QR Code to Add Device
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-gray-900">Aquaculture Dashboard</h1>
              {devices.length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Device:</span>
                  <select
                    value={activeDeviceId || ''}
                    onChange={(e) => useDeviceStore.getState().setActiveDevice(e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {devices.map(device => (
                      <option key={device.id} value={device.id}>
                        {device.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isGlobalOn ? 'bg-green-500' : 'bg-gray-400'}`} />
                <span className="text-sm text-gray-600">
                  {isGlobalOn ? 'Monitoring Active' : 'Monitoring Inactive'}
                </span>
              </div>
              
              <button
                onClick={onScanQR}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Add Device
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeDevice ? (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {latestReading && deviceStatus ? (
                <>
                  <KPICard
                    title="Temperature"
                    value={latestReading.temperature}
                    unit="°C"
                    status={deviceStatus.temperature.status}
                    lastUpdate={latestReading.timestamp}
                    threshold={{ min: 15, max: 30 }}
                  />
                  <KPICard
                    title="pH Level"
                    value={latestReading.ph}
                    unit="pH"
                    status={deviceStatus.ph.status}
                    lastUpdate={latestReading.timestamp}
                    threshold={{ min: 6.5, max: 8.5 }}
                  />
                  <KPICard
                    title="Turbidity"
                    value={latestReading.turbidity}
                    unit="NTU"
                    status={deviceStatus.turbidity.status}
                    lastUpdate={latestReading.timestamp}
                    threshold={{ min: 0, max: 100 }}
                  />
                </>
              ) : (
                <div className="col-span-3 bg-white rounded-lg shadow-sm border p-8 text-center">
                  <div className="text-gray-500">
                    <div className="text-lg font-medium mb-2">No Data Available</div>
                    <div className="text-sm">
                      Turn on the device to start collecting telemetry data
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chart */}
            <TelemetryChart
              readings={deviceReadings}
              timeRange={selectedTimeRange}
              onTimeRangeChange={setSelectedTimeRange}
            />

            {/* Data Table Toggle */}
            <div className="flex justify-center">
              <button
                onClick={() => setShowDataTable(!showDataTable)}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                {showDataTable ? 'Hide' : 'Show'} Historical Data Table
              </button>
            </div>

            {/* Data Table */}
            {showDataTable && (
              <DataTable
                readings={deviceReadings}
                deviceName={activeDevice.name}
              />
            )}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
            <div className="text-gray-500">
              <div className="text-lg font-medium mb-2">No Active Device</div>
              <div className="text-sm">
                Select a device from the dropdown above to view its data
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
