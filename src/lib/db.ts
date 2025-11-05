// Database configuration and connection utilities
import { Client } from 'pg';

// PostgreSQL configuration (matching DIPProject-main/server.js)
const dbConfig = {
  host: process.env.DB_HOST || 'dpi-db-1.clscg46444e3.ap-southeast-2.rds.amazonaws.com',
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'dpipassword',
  database: process.env.DB_NAME || 'ProjectDB1',
  ssl: { rejectUnauthorized: false },
};

let dbClient: Client | null = null;

export async function getDbClient(): Promise<Client> {
  if (!dbClient || dbClient.ended) {
    dbClient = new Client(dbConfig);
    await dbClient.connect();
    console.log('✅ Connected to PostgreSQL');
  }
  return dbClient;
}

export async function closeDbConnection(): Promise<void> {
  if (dbClient && !dbClient.ended) {
    await dbClient.end();
    dbClient = null;
    console.log('✅ PostgreSQL connection closed');
  }
}

// Telemetry data interface matching PostgreSQL schema
export interface TelemetryRow {
  id: number;
  sensor_name: string;
  temperature: number;
  ph: number;
  turbidity: number;
  timestamp: Date;
}

// Fetch telemetry data from PostgreSQL
export async function fetchTelemetryData(
  sensorName?: string,
  limit: number = 1000,
  hours?: number
): Promise<TelemetryRow[]> {
  const client = await getDbClient();
  
  let query = `
    SELECT id, sensor_name, temperature, ph, turbidity, timestamp
    FROM telemetry
  `;
  const params: (string | number)[] = [];
  
  const conditions: string[] = [];
  
  if (sensorName) {
    conditions.push(`sensor_name = $${params.length + 1}`);
    params.push(sensorName);
  }
  
  if (hours) {
    // Use parameterized query for hours interval
    conditions.push(`timestamp >= NOW() - INTERVAL '${hours} hours'`);
  }
  
  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }
  
  query += ` ORDER BY timestamp DESC LIMIT $${params.length + 1}`;
  params.push(limit);
  
  const result = await client.query(query, params);
  return result.rows;
}

// Get latest reading for a sensor
export async function getLatestReading(sensorName: string): Promise<TelemetryRow | null> {
  const client = await getDbClient();
  
  const query = `
    SELECT id, sensor_name, temperature, ph, turbidity, timestamp
    FROM telemetry
    WHERE sensor_name = $1
    ORDER BY timestamp DESC
    LIMIT 1
  `;
  
  const result = await client.query(query, [sensorName]);
  return result.rows[0] || null;
}

// Get all unique sensor names
export async function getAllSensorNames(): Promise<string[]> {
  const client = await getDbClient();
  
  const query = `
    SELECT DISTINCT sensor_name
    FROM telemetry
    ORDER BY sensor_name
  `;
  
  const result = await client.query(query);
  return result.rows.map(row => row.sensor_name);
}

// Test database connection
export async function testConnection(): Promise<boolean> {
  try {
    const client = await getDbClient();
    await client.query('SELECT 1');
    return true;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Database connection test failed:', errorMessage);
    return false;
  }
}

