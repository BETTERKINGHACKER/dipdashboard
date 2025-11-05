# 🧪 Quick Local Test Guide

Test your dashboard **right now** without ESP32 or server.js!

## ⚡ 5-Minute Test

### Step 1: Start Dashboard
```bash
cd aquaculture-dashboard
npm run dev
```
Open: **http://localhost:3000**

### Step 2: Test QR Scanner (30 seconds)
1. Click **"Add Device"** button
2. Switch to **"Manual"** mode
3. Enter: `AQUA_DEVICE_esp32_water_sampler_1`
4. Click **"Add Device"**
5. ✅ **Success!** Device added

### Step 3: Test Device Controls (30 seconds)
1. Go to **Devices** tab
2. Find your device
3. Click **"Turn On"** → Should turn green ✅
4. Click **"Turn Off"** → Should turn gray ✅

### Step 4: Test Dashboard UI (1 minute)
1. Go to **Dashboard** tab
2. ✅ Should show "No Data Available" (normal - no DB yet)
3. Turn device **ON**
4. ✅ Should try to fetch (may show error - that's OK!)
5. Click **"Show Historical Data Table"**
6. ✅ Table should appear
7. Click **"Export CSV"**
8. ✅ CSV should download

### Step 5: Test Charts (30 seconds)
1. ✅ Charts should render (even if empty)
2. Try changing time range buttons
3. ✅ Should work smoothly

### Step 6: Test Multiple Devices (1 minute)
1. Add 2 more devices:
   - `AQUA_DEVICE_DEVICE_2`
   - `AQUA_DEVICE_DEVICE_3`
2. ✅ All should appear
3. ✅ Device dropdown should show
4. ✅ Can switch between devices

## ✅ What Should Work

- ✅ **QR Scanner** - Manual entry works
- ✅ **Device Management** - Add/remove devices
- ✅ **ON/OFF Toggle** - Controls work
- ✅ **Dashboard UI** - All components render
- ✅ **Charts** - Render (empty state)
- ✅ **Data Table** - Shows/hides
- ✅ **CSV Export** - Downloads file
- ✅ **Device Switching** - Dropdown works
- ✅ **Responsive Design** - Works on mobile/desktop

## ⚠️ What's Expected (Not Errors)

- ⚠️ "No Data Available" - Normal (no database yet)
- ⚠️ Database connection errors in console - Normal (DB not connected)
- ⚠️ Empty charts - Normal (no data to show)

## 🎯 Success Checklist

If these work, dashboard is ready! ✅

- [ ] Dashboard starts (`npm run dev`)
- [ ] QR scanner opens
- [ ] Can add device manually
- [ ] Device appears in list
- [ ] Can turn device ON/OFF
- [ ] Dashboard tab loads
- [ ] Charts render
- [ ] Data table toggle works
- [ ] CSV export works
- [ ] No crashes

## 🐛 If Something Breaks

1. **Check browser console** (F12)
2. **Check terminal** where `npm run dev` is running
3. **Clear browser cache** (Ctrl+Shift+R or Cmd+Shift+R)
4. **Restart**: Stop server (Ctrl+C) and run `npm run dev` again

---

**That's it!** If all UI components work, your dashboard is ready to send! 🚀

See `TESTING.md` for detailed testing guide.

