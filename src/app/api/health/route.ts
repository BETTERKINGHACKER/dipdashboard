import { NextResponse } from 'next/server';
import { testConnection } from '@/lib/db';

// GET /api/health - Health check endpoint
export async function GET() {
  try {
    const isConnected = await testConnection();
    
    return NextResponse.json({
      success: isConnected,
      database: isConnected ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      {
        success: false,
        database: 'error',
        error: errorMessage,
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}

