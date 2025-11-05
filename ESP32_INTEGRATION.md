# ESP32 Integration Guide

## Overview
This document explains how to connect your ESP32 devices to the Aquaculture Dashboard using MQTT and PostgreSQL.

## Architecture

```
ESP32 → MQTT (HiveMQ Cloud) → Node.js Server → PostgreSQL → Next.js Dashboard
```

## Current Setup (from DIPProject-main)

### MQTT Configuration
- **Broker**: `06646ebbaf764dc79fd6b81ed8218375.s1.eu.hivemq.cloud:8883`
- **Topic**: `water_sampler/data`
- **Credentials**: 
  - ESP32: `dipusername` / `Dippassword1`
  - Server: `server_username` / `Server_password1`

### PostgreSQL Configuration
- **Host**: `dpi-db-1.clscg46444e3.ap-southeast-2.rds.amazonaws.com`
- **Database**: `ProjectDB1`
- **User**: `postgres`
- **Password**: `dpipassword`
- **Table**: `telemetry`
  - Columns: `id`, `sensor_name`, `temperature`, `ph`, `turbidity`, `timestamp`

## Integration Steps

### 1. Generate QR Code for ESP32

1. Open the dashboard: http://localhost:3000
2. Go to "Devices" tab
3. Use the ESP32 QR Code Generator:
   - Enter Device ID (e.g., `ESP32_DEVICE_001`)
   - Generate QR code
   - **IMPORTANT**: Use the Device ID as your sensor name in ESP32 code

### 2. Update ESP32 Code

The ESP32 code (`sketch_oct29a.ino`) currently uses hardcoded sensor name. Update it to use your Device ID:

**Current code (line 27):**
```cpp
const char* mqtt_client_id= "esp32_water_sampler_1";
```

**Recommended update:**
```cpp
// Use your Device ID from QR code generator
const char* mqtt_client_id= "ESP32_DEVICE_001";  // Change this to match your Device ID
```

**Current MQTT message format (line 229-233):**
```cpp
snprintf(payload, sizeof(payload),
         "{\"tempC\":%.2f,\"pH\":%.2f,\"NTU\":%.2f}",
         ...);
```

**Recommended: Include device ID in message:**
```cpp
snprintf(payload, sizeof(payload),
         "{\"deviceId\":\"%s\",\"tempC\":%.2f,\"pH\":%.2f,\"NTU\":%.2f}",
         mqtt_client_id,  // Add device ID
         ...);
```

### 3. Update Node.js Server

Update `DIPProject-main/server.js` to use device ID from MQTT message:

**Current code (line 59):**
```javascript
const sensorName = "esp32_water_sampler_1";
```

**Recommended update:**
```javascript
// Extract device ID from message if available, otherwise use client ID
const deviceId = data.deviceId || mqttClient.options.clientId || "esp32_water_sampler_1";
const sensorName = deviceId;  // Use device ID as sensor name
```

### 4. Connect Device to Dashboard

1. **Generate QR Code**:
   - Device ID: `ESP32_DEVICE_001` (or your custom ID)
   - Generate and download QR code

2. **Add Device to Dashboard**:
   - Go to Devices tab
   - Click "Add Device"
   - Scan QR code or enter manually: `AQUA_DEVICE_ESP32_DEVICE_001`
   - Device will be added with sensor name matching your Device ID

3. **Verify Sensor Name Mapping**:
   - The dashboard maps Device ID → Sensor Name
   - Your ESP32 should publish with sensor name = Device ID
   - Example: Device ID `ESP32_DEVICE_001` → Sensor Name `ESP32_DEVICE_001`

## Data Flow

1. **ESP32** reads sensors and publishes to MQTT:
   ```json
   {
     "deviceId": "ESP32_DEVICE_001",
     "tempC": 22.5,
     "pH": 7.2,
     "NTU": 15.3
   }
   ```

2. **Node.js Server** receives MQTT message and stores in PostgreSQL:
   - Uses `deviceId` as `sensor_name` in database

3. **Dashboard** fetches data from PostgreSQL:
   - Maps device's sensor name to database queries
   - Displays real-time data from your ESP32

## Testing

1. **Test Database Connection**:
   - Visit: http://localhost:3000/api/health
   - Should return: `{"success": true, "database": "connected"}`

2. **Test Telemetry Fetch**:
   - Visit: http://localhost:3000/api/telemetry?sensorName=ESP32_DEVICE_001
   - Should return telemetry data from PostgreSQL

3. **Verify ESP32 Connection**:
   - Ensure ESP32 is publishing to MQTT
   - Check Node.js server logs for received messages
   - Verify data appears in PostgreSQL
   - Check dashboard shows data

## Troubleshooting

### Dashboard shows no data
- Check database connection: `/api/health`
- Verify sensor name matches Device ID
- Check PostgreSQL has data: Query `SELECT * FROM telemetry ORDER BY timestamp DESC LIMIT 10;`

### ESP32 not connecting
- Verify WiFi credentials
- Check MQTT broker credentials
- Ensure ESP32 has correct device ID

### Data not appearing in database
- Check Node.js server is running
- Verify MQTT subscription is active
- Check server logs for errors

## Next Steps

1. ✅ Generate QR code for your ESP32 device
2. ⏳ Update ESP32 code with Device ID
3. ⏳ Update Node.js server to use device ID from messages
4. ⏳ Test end-to-end data flow
5. ⏳ Verify dashboard displays real data

