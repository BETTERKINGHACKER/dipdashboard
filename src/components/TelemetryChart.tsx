'use client';

import { useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { TelemetryReading } from '@/types';
import { CHART_TIME_RANGES } from '@/lib/constants';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface TelemetryChartProps {
  readings: TelemetryReading[];
  timeRange: { label: string; hours: number };
  onTimeRangeChange: (timeRange: { label: string; hours: number }) => void;
}

export default function TelemetryChart({ 
  readings, 
  timeRange, 
  onTimeRangeChange 
}: TelemetryChartProps) {
  const chartRef = useRef<ChartJS<'line'>>(null);

  // Filter readings by time range
  const filteredReadings = readings.filter(reading => {
    const cutoffTime = new Date(Date.now() - timeRange.hours * 60 * 60 * 1000);
    return reading.timestamp >= cutoffTime;
  });

  // Prepare chart data
  const chartData = {
    labels: filteredReadings.map(reading => reading.timestamp.toLocaleTimeString()),
    datasets: [
      {
        label: 'Temperature (°C)',
        data: filteredReadings.map(reading => reading.temperature),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.1,
        yAxisID: 'y',
      },
      {
        label: 'pH',
        data: filteredReadings.map(reading => reading.ph),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.1,
        yAxisID: 'y1',
      },
      {
        label: 'Turbidity (NTU)',
        data: filteredReadings.map(reading => reading.turbidity),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
        yAxisID: 'y2',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: `Telemetry Data - Last ${timeRange.label}`,
      },
      tooltip: {
        callbacks: {
          title: (context: { label: string }[]) => {
            return new Date(context[0].label).toLocaleString();
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time',
        },
      },
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: {
          display: true,
          text: 'Temperature (°C)',
        },
        min: 10,
        max: 35,
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        title: {
          display: true,
          text: 'pH',
        },
        min: 6,
        max: 9,
        grid: {
          drawOnChartArea: false,
        },
      },
      y2: {
        type: 'linear' as const,
        display: false,
        min: 0,
        max: 100,
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      {/* Time Range Selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {CHART_TIME_RANGES.map((range) => (
          <button
            key={range.hours}
            onClick={() => onTimeRangeChange(range)}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              timeRange.hours === range.hours
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-80">
        {filteredReadings.length > 0 ? (
          <Line ref={chartRef} data={chartData} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-lg font-medium mb-2">No Data Available</div>
              <div className="text-sm">
                Turn on a device to start collecting telemetry data
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chart Info */}
      <div className="mt-4 text-sm text-gray-600">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>Temperature</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>pH</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>Turbidity</span>
          </div>
        </div>
        <div className="mt-2">
          Showing {filteredReadings.length} readings from the last {timeRange.label.toLowerCase()}
        </div>
      </div>
    </div>
  );
}
