# 🐟 Aquaculture Dashboard - Quick Start Guide

A real-time dashboard for monitoring aquaculture sensor data from ESP32 devices via PostgreSQL database.

## 🚀 Quick Start (3 Steps!)

### Step 1: Install Dependencies
```bash
cd aquaculture-dashboard
npm install
```

### Step 2: Start the Dashboard
```bash
npm run dev
```

### Step 3: Open in Browser
Open: **http://localhost:3000**

That's it! 🎉

---

## 📋 How to Use

### 1. Add Your ESP32 Device

**Option A: Scan QR Code**
- Click **"Add Device"** or go to **Devices** tab
- Click **"Scan QR Code"**
- Point camera at ESP32 QR code

**Option B: Manual Entry**
- In QR Scanner, switch to **"Manual"** mode
- Enter: `AQUA_DEVICE_esp32_water_sampler_1`
- Click **"Add Device"**

### 2. Turn Device ON

- Go to **Devices** tab
- Find your device
- Click **"Turn On"** (or use **Global Control** → **All On**)
- Device status should turn **green** (Active)

### 3. View Data

- Go to **Dashboard** tab
- You'll see:
  - **KPI Cards**: Current Temperature, pH, Turbidity
  - **Charts**: Historical trends
  - **Data Table**: All readings (click "Show Historical Data Table")

### 4. Pause/Resume Data Collection

- Click **"Turn Off"** → Stops fetching data
- Click **"Turn On"** → Resumes fetching (every 5 seconds)

### 5. Export Data to CSV

- Click **"Show Historical Data Table"**
- Click **"Export CSV"**
- CSV file downloads automatically

---

## 🔧 Requirements

- **Node.js** 18+ installed
- **PostgreSQL Database** running (same database as server.js uses)
- **Server.js** running (to receive ESP32 data and save to database)

---

## 📊 Database Connection

The dashboard connects to PostgreSQL database:
- **Host**: `dpi-db-1.clscg46444e3.ap-southeast-2.rds.amazonaws.com`
- **Database**: `ProjectDB1`
- **User**: `postgres`
- **Password**: `dpipassword`

**Note**: Database credentials are hardcoded in `src/lib/db.ts`. To change, edit that file.

---

## 🐛 Troubleshooting

### Dashboard won't start?
```bash
# Make sure you're in the right folder
cd aquaculture-dashboard

# Install dependencies
npm install

# Try again
npm run dev
```

### No data showing?
1. **Check device is ON** (green status in Devices tab)
2. **Check database has data**: 
   - Make sure server.js is running
   - Verify ESP32 is sending data
   - Check database: `SELECT * FROM telemetry ORDER BY timestamp DESC LIMIT 10;`
3. **Check browser console** (F12) for errors
4. **Test API**: Visit `http://localhost:3000/api/health` - should show `{"success":true,"database":"connected"}`

### QR Scanner not working?
- Use **Manual** mode instead
- Enter QR code data manually: `AQUA_DEVICE_esp32_water_sampler_1`

### Can't connect to database?
- Verify database is accessible
- Check network/firewall settings
- Check database credentials in `src/lib/db.ts`

---

## 📁 Project Structure

```
aquaculture-dashboard/
├── src/
│   ├── app/              # Next.js pages and API routes
│   │   ├── page.tsx      # Main homepage
│   │   └── api/          # API endpoints (connect to database)
│   ├── components/       # React components
│   │   ├── Dashboard.tsx # Main dashboard view
│   │   ├── DeviceList.tsx # Device management
│   │   ├── QRScanner.tsx # QR code scanner
│   │   └── ...
│   ├── stores/          # State management (Zustand)
│   ├── lib/             # Utilities and database connection
│   └── types/           # TypeScript types
├── package.json
└── README.md
```

---

## 🔑 Important Notes

1. **Device ID = Sensor Name**: When scanning QR code `AQUA_DEVICE_esp32_water_sampler_1`, the device ID is `esp32_water_sampler_1`. This must match the `sensor_name` in your database.

2. **Data Flow**:
   ```
   ESP32 → MQTT → server.js → PostgreSQL → Dashboard
   ```

3. **Data Refresh**: Dashboard fetches new data every 5 seconds when device is ON.

4. **Browser Storage**: Devices and settings are saved in browser localStorage.

---

## 🆘 Need Help?

- Check browser console (F12) for error messages
- Check server.js console for database/MQTT errors
- Verify database connection: `http://localhost:3000/api/health`
- Test API endpoint: `http://localhost:3000/api/telemetry?sensorName=esp32_water_sampler_1`

---

## ✅ Checklist Before Running

- [ ] Node.js 18+ installed
- [ ] PostgreSQL database accessible
- [ ] server.js running (receiving ESP32 data)
- [ ] ESP32 sending data to database
- [ ] Dashboard dependencies installed (`npm install`)
- [ ] Dashboard started (`npm run dev`)

---

**Enjoy monitoring your aquaculture system! 🐟📊**

