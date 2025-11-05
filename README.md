# 🐟 Aquaculture Dashboard

A real-time web dashboard for monitoring aquaculture sensor data from ESP32 devices. The dashboard connects to PostgreSQL database to display live telemetry data (temperature, pH, turbidity) with charts, tables, and CSV export capabilities.

## ⚡ Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
# Navigate to: http://localhost:3000
```

See `QUICK_START.md` for detailed instructions.

## Features

### 🔗 Device Management
- **QR Code Scanning**: Link aquaculture monitoring devices by scanning QR codes
- **Device List**: View all linked devices with their current status
- **Device Switcher**: Toggle between multiple devices (hidden if only one device)
- **Device Status**: Show online/offline status for each device

### 🎛️ Remote Control
- **On/Off Toggle**: Master switch to start/stop data collection across all devices
- **Individual Device Control**: Turn specific devices on/off independently
- **Remote Commands**: Simulate sending commands to devices (start/stop monitoring)
- **Connection Status**: Visual indicators showing device connectivity

### 📊 Data Collection & Simulation
- **Realistic Telemetry**: Generate fake sensor data matching PostgreSQL schema:
  ```sql
  CREATE TABLE telemetry (
      id SERIAL PRIMARY KEY,
      sensor_name VARCHAR(50),
      temperature NUMERIC(6,2),
      ph NUMERIC(4,2),
      turbidity NUMERIC(6,2),
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
  ```
- **Smart Data Generation**: Only generate readings when devices are "on"
- **Realistic Ranges**: Temperature (15-30°C), pH (6.5-8.5), Turbidity (0-100 NTU)
- **Natural Variations**: Gradual changes with occasional spikes/anomalies

### 📈 Live Dashboard
- **Real-Time Updates**: Data refreshes every 5 seconds when devices are active
- **KPI Cards**: Current values for temperature, pH, turbidity
- **Traffic Light System**: 
  - 🟢 SAFE: All parameters within normal ranges
  - 🟡 CAUTION: One parameter approaching limits
  - 🔴 DANGER: Critical parameter exceeded
- **Threshold Management**: Configurable limits for each parameter

### 📊 Data Visualization
- **Interactive Charts**: Line charts showing trends over 1h, 6h, 24h periods
- **Multi-Parameter View**: Overlay multiple sensors on same chart
- **Zoom & Pan**: Interactive chart controls
- **Chart Library**: Using Chart.js for beautiful visualizations

### 📋 Historical Data
- **Data Table**: Sortable, filterable table of all readings
- **Date Range Picker**: Select custom time periods
- **CSV Export**: Download data for external analysis
- **Search & Filter**: Find specific readings by device, date, or parameter

### 📱 User Experience
- **Mobile-First Design**: Optimized for smartphone use
- **Progressive Web App**: Can be installed on mobile devices
- **Dark/Light Mode**: Theme switching capability
- **Responsive Layout**: Works on tablets and desktops
- **Loading States**: Smooth transitions and loading indicators

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **QR Scanner**: @yudiel/react-qr-scanner
- **State Management**: Zustand
- **Storage**: localStorage for persistence
- **Icons**: Lucide React

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd aquaculture-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### One-Command Setup
```bash
npm run dev
```

## Usage

### Getting Started

1. **Add Demo Devices** (for testing):
   - Go to the "Devices" tab
   - Click "Show Options" in the Demo Mode section
   - Click "Add All Demo Devices" to quickly set up test devices

2. **Link Real Devices**:
   - Click "Add Device" or "Scan QR Code"
   - Point your camera at a device QR code
   - The device will be automatically linked

3. **Control Devices**:
   - Use the "Global Control" toggle to turn all devices on/off
   - Use individual device controls for specific devices
   - Only active devices will generate telemetry data

4. **View Data**:
   - Switch to the "Dashboard" tab to see live data
   - View KPI cards with current readings and status
   - Explore interactive charts with different time ranges
   - Access historical data table and export CSV files

### Demo QR Codes

For testing purposes, you can use these QR codes:
- `AQUA_DEVICE_DEMO_DEVICE_1`
- `AQUA_DEVICE_DEMO_DEVICE_2`
- `AQUA_DEVICE_DEMO_DEVICE_3`

### Data Flow

1. **Device Linking**: Scan QR → Add device to local storage
2. **Remote Control**: Toggle on/off → Simulate device state change
3. **Data Generation**: When "on" → Generate realistic sensor readings
4. **Real-Time Updates**: 5-second intervals → Update dashboard
5. **Data Persistence**: Store readings in localStorage
6. **Export**: Generate CSV from stored data

## Project Structure

```
aquaculture-dashboard/
├── src/
│   ├── app/                 # Next.js app router
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main page
│   ├── components/         # Reusable UI components
│   │   ├── ui/            # Base UI components
│   │   ├── Dashboard.tsx  # Main dashboard
│   │   ├── DeviceList.tsx # Device management
│   │   ├── QRScanner.tsx  # QR code scanning
│   │   ├── KPICard.tsx    # KPI display cards
│   │   ├── TelemetryChart.tsx # Data visualization
│   │   ├── DataTable.tsx  # Historical data table
│   │   └── DemoSetup.tsx  # Demo data setup
│   ├── stores/            # Zustand state management
│   │   ├── deviceStore.ts # Device state
│   │   ├── telemetryStore.ts # Telemetry data
│   │   └── settingsStore.ts # App settings
│   ├── lib/               # Utilities and helpers
│   │   ├── constants.ts   # App constants
│   │   ├── utils.ts       # Utility functions
│   │   └── demoData.ts    # Demo data generation
│   └── types/             # TypeScript definitions
│       └── index.ts       # Type definitions
├── public/                # Static assets
├── package.json
└── README.md
```

## Key Components

- **QRScanner**: Camera-based QR code scanning
- **DeviceList**: Manage linked devices
- **Dashboard**: Main monitoring interface
- **TelemetryChart**: Data visualization components
- **DataTable**: Historical data view
- **DemoSetup**: Demo data for testing

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Data Persistence

The app uses localStorage to persist:
- Linked devices
- Telemetry readings
- App settings
- Active device selection

### Customization

- **Thresholds**: Modify `DEFAULT_THRESHOLDS` in `src/lib/constants.ts`
- **Data Ranges**: Adjust `DATA_RANGES` for realistic sensor values
- **Refresh Rate**: Change `REFRESH_INTERVAL` in constants
- **Styling**: Customize Tailwind classes throughout components

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers with camera access

## License

MIT License - feel free to use this project for your aquaculture monitoring needs!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Note**: This is a frontend-only simulation. For production use, you'll need to integrate with your actual backend API and device communication protocols.