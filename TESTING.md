# 🧪 Testing the Dashboard Locally

This guide helps you test the dashboard **without ESP32 or server.js running**.

## Step 1: Start the Dashboard

```bash
cd aquaculture-dashboard
npm install  # if not done already
npm run dev
```

Open: **http://localhost:3000**

## Step 2: Test QR Scanner ✅

1. Click **"Add Device"** or go to **Devices** tab
2. Click **"Scan QR Code"**
3. **Test Manual Entry:**
   - Switch to **"Manual"** mode
   - Enter: `AQUA_DEVICE_esp32_water_sampler_1`
   - Click **"Add Device"**
   - ✅ Should see success message
   - ✅ Device should appear in Devices list

## Step 3: Test Device Controls ✅

1. Go to **Devices** tab
2. Find your device
3. **Test ON/OFF:**
   - Click **"Turn On"** → Status should turn green (Active)
   - Click **"Turn Off"** → Status should turn gray (Inactive)
   - ✅ Controls should work

## Step 4: Test Dashboard UI ✅

1. Go to **Dashboard** tab
2. **With Device OFF:**
   - ✅ Should show "No Data Available" message
   - ✅ Should show "Turn on the device to start collecting telemetry data"
3. **With Device ON:**
   - ✅ Should try to fetch data (will show error if DB not connected, but UI should work)
   - ✅ Charts should render (even if empty)
   - ✅ Data table toggle should work

## Step 5: Test Database Connection ✅

1. Open browser console (F12)
2. Visit: **http://localhost:3000/api/health**
3. **Expected Results:**
   - If database accessible: `{"success":true,"database":"connected"}`
   - If database NOT accessible: `{"success":false,"database":"disconnected"}`
   - ✅ Either way, API should respond (not crash)

## Step 6: Test with Demo Data ✅

1. Go to **Devices** tab
2. Scroll to **"Demo Setup"** section
3. Click **"Show Options"**
4. Click **"Add All Demo Devices"**
5. ✅ Demo devices should appear
6. Turn ON demo devices
7. Go to **Dashboard** tab
8. ✅ Should see demo data (if demo data generation is working)

## Step 7: Test CSV Export ✅

1. Go to **Dashboard** tab
2. Click **"Show Historical Data Table"**
3. ✅ Table should appear
4. Click **"Export CSV"**
5. ✅ CSV file should download (even if empty)

## Step 8: Test Charts ✅

1. Go to **Dashboard** tab
2. ✅ Charts should render (even if no data)
3. Try changing time range (1h, 6h, 24h)
4. ✅ Chart controls should work

## Step 9: Test Multiple Devices ✅

1. Add multiple devices via QR scanner:
   - `AQUA_DEVICE_DEVICE_1`
   - `AQUA_DEVICE_DEVICE_2`
   - `AQUA_DEVICE_DEVICE_3`
2. ✅ All devices should appear in list
3. ✅ Device switcher dropdown should appear
4. ✅ Can switch between devices

## Step 10: Test Error Handling ✅

1. Turn device ON
2. Open browser console (F12)
3. Look for errors:
   - ✅ Should see: "Error fetching data for sensor..." (expected if DB not connected)
   - ✅ Dashboard should NOT crash
   - ✅ Should show "No Data Available" gracefully

## ✅ What Should Work Without Server/ESP32:

- ✅ QR Scanner (manual entry)
- ✅ Device Management (add/remove)
- ✅ Device ON/OFF toggle
- ✅ Dashboard UI rendering
- ✅ Charts rendering (empty state)
- ✅ Data table (empty state)
- ✅ CSV export (empty data)
- ✅ Device switching
- ✅ All UI components

## ⚠️ What Won't Work Without Server/ESP32:

- ❌ Real data from database (will show "No Data Available")
- ❌ Database connection (will show error, but handled gracefully)

## 🎯 Quick Test Checklist

Run through these quickly:

1. [ ] Dashboard starts (`npm run dev`)
2. [ ] Can add device via QR scanner
3. [ ] Device appears in Devices list
4. [ ] Can turn device ON/OFF
5. [ ] Dashboard tab loads
6. [ ] Charts render (even if empty)
7. [ ] Data table toggle works
8. [ ] CSV export button works
9. [ ] No console errors (except expected DB connection errors)
10. [ ] UI looks good and responsive

## 🐛 If Something Doesn't Work:

1. **Check browser console** (F12) for errors
2. **Check terminal** where `npm run dev` is running
3. **Verify all files exist:**
   ```bash
   ls src/components/
   ls src/stores/
   ls src/lib/
   ```
4. **Try clearing browser cache:**
   - Open DevTools (F12)
   - Right-click refresh button
   - Click "Empty Cache and Hard Reload"

## ✅ Success Criteria

The dashboard is ready if:
- ✅ All UI components render
- ✅ QR scanner works (manual mode)
- ✅ Device controls work
- ✅ No crashes when database is unavailable
- ✅ Error messages are clear and helpful

---

**Note**: It's normal to see database connection errors if server.js isn't running. The dashboard should handle these gracefully and still be usable for UI testing.

