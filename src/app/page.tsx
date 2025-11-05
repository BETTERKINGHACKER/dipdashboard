'use client';

import { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import DeviceList from '@/components/DeviceList';
import QRScanner from '@/components/QRScanner';
import DemoSetup from '@/components/DemoSetup';
import ESP32QRGenerator from '@/components/ESP32QRGenerator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Smartphone, BarChart3 } from 'lucide-react';

export default function Home() {
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <QRScanner 
        isOpen={isQRScannerOpen} 
        onClose={() => setIsQRScannerOpen(false)} 
      />
      
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">🐟</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Aquaculture Dashboard</h1>
            </div>
            <div className="text-sm text-gray-600">
              Real-time Monitoring System
            </div>
          </div>
        </div>
      </div>
      
      <Tabs defaultValue="dashboard" className="w-full">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="dashboard" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="devices" className="flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                Devices
              </TabsTrigger>
            </TabsList>
          </div>
        </div>
        
        <TabsContent value="dashboard" className="mt-0">
          <Dashboard onScanQR={() => setIsQRScannerOpen(true)} />
        </TabsContent>
        
        <TabsContent value="devices" className="mt-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <ESP32QRGenerator />
            <DemoSetup />
            <DeviceList onScanQR={() => setIsQRScannerOpen(true)} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}