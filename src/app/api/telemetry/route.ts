import { NextRequest, NextResponse } from 'next/server';
import { fetchTelemetryData, getLatestReading, getAllSensorNames, testConnection } from '@/lib/db';

// GET /api/telemetry - Fetch telemetry data
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sensorName = searchParams.get('sensorName') || undefined;
    const limit = parseInt(searchParams.get('limit') || '1000');
    const hours = searchParams.get('hours') ? parseInt(searchParams.get('hours')!) : undefined;

    const data = await fetchTelemetryData(sensorName, limit, hours);
    
    return NextResponse.json({
      success: true,
      data,
      count: data.length,
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch telemetry data';
    console.error('Error fetching telemetry data:', error);
    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}

