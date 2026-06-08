# 🚖 營運結算系統 (Settlement App)

A React Native mobile application for tracking taxi/vehicle operating costs including tunnel fees and car rentals.

## 🎯 Features

- **Tunnel Fees Tracking**: Quick buttons for 9 major Hong Kong tunnels with preset prices
- **Car Rental Records**: Log daily rental expenses with date selection
- **CSV Export**: Generate detailed settlement reports for a date range
- **Data Persistence**: All data stored locally using AsyncStorage
- **Statistics**: View summary of tunnel and rental expenses
- **Dark Mode**: Toggle dark/light theme (settings ready)
- **Delete Records**: Easy remove individual entries or all data

## 📱 Supported Tunnels

- 紅隧 ($12.5)
- 東隧 ($12.5)
- 西隧 ($12.5)
- 獅子山 ($4)
- 香港仔 ($4)
- 大欖 ($14)
- 尖山 ($4)
- 城門 ($4)
- 大老山 ($10)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Expo CLI: `npm install -g expo-cli`

### Installation

```bash
npm install
```

### Run on iOS
```bash
npm run ios
```

### Run on Android
```bash
npm run android
```

### Run on Web
```bash
npm run web
```

## 📁 Project Structure

```
taxi-settlement-app/
├── App.js                 # Main navigation setup
├── screens/
│   ├── TunnelScreen.js   # Tunnel fees tracking
│   ├── RentScreen.js     # Car rental records
│   ├── ExportScreen.js   # CSV export & statistics
│   └── SettingsScreen.js # App settings
├── package.json
└── README.md
```

## 🛠️ Technologies

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform
- **React Navigation** - Bottom tab navigation
- **AsyncStorage** - Local data persistence
- **Expo File System** - File operations
- **Expo Sharing** - Export & share files

## 📄 Export Format

The CSV export includes:
- Date
- Time (for tunnel fees)
- Entry type (Tunnel/Rent)
- Amount
- Total summary

## 🔒 Data Privacy

All data is stored locally on your device. No cloud sync or external uploads.

## 📄 License

MIT License

## 👨‍💻 Author

Settlement Team - 2024
