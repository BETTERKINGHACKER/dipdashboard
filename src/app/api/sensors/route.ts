import { NextResponse } from 'next/server';
import { getAllSensorNames, testConnection } from '@/lib/db';

// GET /api/sensors - Get all sensor names
export async function GET() {
  try {
    // Test connection first
    const isConnected = await testConnection();
    if (!isConnected) {
      return NextResponse.json(
        {
          success: false,
          error: 'Database connection failed',
        },
        { status: 503 }
      );
    }

    const sensors = await getAllSensorNames();
    
    return NextResponse.json({
      success: true,
      data: sensors,
      count: sensors.length,
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch sensors';
    console.error('Error fetching sensors:', error);
    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}

