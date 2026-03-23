# RapidAPI Client

This is a small Electron + Vite + Express app for sending HTTP requests and running request collections.

## Requirements
- Node.js 20.x or newer
- npm 10.x or newer

## Quick start
1. `npm install`
2. `npm run dev`

## Project layout
- `backend/server.js`: express API and request runner
- `frontend/`: Vite + React UI
- `electron/main.js`: desktop wrapper loading `http://localhost:5173`

## Notes
- `package.json` now contains `engines` and `start` / `dev` scripts for better Node/npm alignment.
