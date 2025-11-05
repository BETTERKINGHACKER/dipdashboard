# Connection Status Guide

## Quick Test

1. **Test Database Connection**:
   - Open: http://localhost:3000/api/health
   - Should show: `{"success": true, "database": "connected"}`

2. **Test Telemetry API**:
   - Open: http://localhost:3000/api/telemetry
   - Should show telemetry data from PostgreSQL

3. **Test Sensors API**:
   - Open: http://localhost:3000/api/sensors
   - Should show list of sensor names from database

## Current Setup

✅ **Database Connection**: Configured to connect to AWS RDS PostgreSQL
- Host: `dpi-db-1.clscg46444e3.ap-southeast-2.rds.amazonaws.com`
- Database: `ProjectDB1`
- Table: `telemetry`

✅ **API Routes**: Created and ready
- `/api/health` - Database health check
- `/api/telemetry` - Get telemetry data
- `/api/telemetry/latest` - Get latest reading
- `/api/sensors` - Get all sensor names

✅ **Dashboard**: Updated to fetch from database
- When device is turned ON, it fetches from PostgreSQL
- Updates every 5 seconds automatically
- Shows real data from your ESP32 devices

## How It Works Now

1. **ESP32** → Publishes to MQTT → **Node.js Server** (`DIPProject-main/server.js`)
2. **Node.js Server** → Inserts into **PostgreSQL** database
3. **Dashboard** → Fetches from **PostgreSQL** via API routes

## Testing Steps

1. Make sure your Node.js server (`DIPProject-main/server.js`) is running:
   ```bash
   cd DIPProject-main
   node server.js
   ```

2. Make sure ESP32 is publishing data to MQTT

3. Check database has data:
   - Visit: http://localhost:3000/api/telemetry
   - Should see JSON with telemetry readings

4. Add device to dashboard:
   - Use ESP32 QR Generator to create Device ID
   - Add device to dashboard
   - Turn device ON
   - Dashboard should fetch and display real data!

## Troubleshooting

**If database connection fails:**
- Check credentials in `src/lib/db.ts`
- Verify AWS RDS is accessible from your network
- Check firewall/security groups

**If no data appears:**
- Verify Node.js server is receiving MQTT messages
- Check PostgreSQL has data: `SELECT * FROM telemetry ORDER BY timestamp DESC LIMIT 10;`
- Verify sensor name matches Device ID in dashboard

**If dashboard shows "No Data":**
- Make sure device is turned ON
- Check browser console for errors
- Verify sensor name matches database sensor_name

