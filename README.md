# PadelDeudaLeague (PDL) 🎾

Ultra-modern PWA for tracking the epic rivalry between **Perch** and **Paquete**.

## Features
- **Arcade/Neon UI**: Glassmorphism, glows, smooth animations.
- **PWA Ready**: Installable on iOS/Android.
- **Real-time Sync**: Google Apps Script backend with polling.
- **Punishment Roulette**: Spin to decide the fate of the loser.

## Deployment

### 1. Backend (Google Apps Script)
Ensure your Google Apps Script has the following endpoints deployed as a Web App (Exec):
- `getActiveMatch`
- `getPlayers`
- `getHistory`
- `createMatch` (POST)
- `updateMatch` (POST)

Copy the Web App URL and update `src/services/api.js`:
```js
const API_BASE_URL = "YOUR_SCRIPT_URL";
const API_KEY = "YOUR_API_KEY";
```

### 2. Frontend (Vercel)
1. Fork/Clone this repo.
2. Import to Vercel.
3. Deploy! (No special build settings needed, Vite defaults work).

### 3. Installation
**iOS**: Open in Safari -> Share -> Add to Home Screen.
**Android**: Open in Chrome -> Install App.

## Development
```bash
npm install
npm run dev
```

## Credits
Built for the glory of Padel.
