'use client';

import { AlertLevel } from '@/types';
import { getAlertColor, getAlertIcon } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: number;
  unit: string;
  status: AlertLevel;
  lastUpdate: Date;
  threshold?: {
    min: number;
    max: number;
  };
}

export default function KPICard({ 
  title, 
  value, 
  unit, 
  status, 
  lastUpdate,
  threshold 
}: KPICardProps) {
  const statusColors = {
    SAFE: 'border-green-200 bg-green-50',
    CAUTION: 'border-yellow-200 bg-yellow-50',
    DANGER: 'border-red-200 bg-red-50',
  };

  const valueColors = {
    SAFE: 'text-green-700',
    CAUTION: 'text-yellow-700',
    DANGER: 'text-red-700',
  };

  return (
    <div className={`rounded-lg border-2 p-4 ${statusColors[status]}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-700">{title}</h3>
        <div className="flex items-center gap-1">
          <span className="text-lg">{getAlertIcon(status)}</span>
          <span className={`text-xs px-2 py-1 rounded-full ${getAlertColor(status)}`}>
            {status}
          </span>
        </div>
      </div>
      
      <div className="mb-2">
        <div className={`text-2xl font-bold ${valueColors[status]}`}>
          {value.toFixed(2)}
          <span className="text-sm font-normal text-gray-600 ml-1">{unit}</span>
        </div>
      </div>
      
      {threshold && (
        <div className="text-xs text-gray-600 mb-2">
          Range: {threshold.min} - {threshold.max} {unit}
        </div>
      )}
      
      <div className="text-xs text-gray-500">
        Updated: {lastUpdate.toLocaleTimeString()}
      </div>
    </div>
  );
}

