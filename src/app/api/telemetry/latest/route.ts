import { NextRequest, NextResponse } from 'next/server';
import { getLatestReading } from '@/lib/db';

// GET /api/telemetry/latest - Get latest reading for a sensor
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sensorName = searchParams.get('sensorName');

    if (!sensorName) {
      return NextResponse.json(
        {
          success: false,
          error: 'sensorName parameter is required',
        },
        { status: 400 }
      );
    }

    const reading = await getLatestReading(sensorName);
    
    if (!reading) {
      return NextResponse.json({
        success: true,
        data: null,
        message: 'No readings found for this sensor',
      });
    }

    return NextResponse.json({
      success: true,
      data: reading,
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch latest reading';
    console.error('Error fetching latest reading:', error);
    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}

