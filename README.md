# WindBorne Balloon Weather Intelligence Dashboard

Real-time visualization and AI-powered analysis of WindBorne Systems' global weather balloon constellation.

## Overview

This application tracks WindBorne's weather balloons in real-time, displays them on an interactive map, fetches weather conditions at each balloon's location, and uses AI to analyze weather trends for individual balloons over 24-hour periods.

## Features

- **Real-time Balloon Tracking**: Visualize balloon positions from the last 24 hours
- **Interactive Map**: Click on any balloon to view its location and current weather
- **Historical Navigation**: Browse through balloon positions hour by hour
- **Weather Integration**: Fetch real-time weather data for any balloon location
- **AI-Powered Analysis**: Get comprehensive weather trend analysis for individual balloons using Google Gemini

## Tech Stack

**Frontend:**
- React 19
- Leaflet & React-Leaflet (maps)
- Vite (build tool)

**Backend:**
- Node.js
- Express
- Google Generative AI (Gemini 2.0 Flash)
- OpenWeatherMap API

## Setup

### Prerequisites
- Node.js (v18+)
- OpenWeatherMap API key
- Google Gemini API key

### Installation

1. Clone the repository
```bash
git clone <your-repo>
cd my-react-app
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file in root directory
```env
OPENWEATHER_API_KEY=your_openweather_key
GEMINI_API_KEY=your_gemini_key
```

4. Run the application
```bash
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:3001

## How to Use

### 1. View Balloon Constellation
- Navigate through different hours using the Prev/Next buttons
- Each marker represents a weather balloon
- Click any marker to see its coordinates and altitude

### 2. Get Weather Data
- Click on a balloon marker
- Weather data loads automatically in the popup
- View temperature, conditions, and wind speed

### 3. Analyze Balloon Trends
- Enter a balloon ID (0 to total balloons - 1)
- Click "Analyze"
- View AI-generated weather trend analysis
- See 24-hour journey data with weather at each location

## API Endpoints

### Get Balloon Positions
```
GET /api/balloons/:hour
```
Returns balloon positions for a specific hour (00-23)

### Get Weather Data
```
GET /api/weather?lat={lat}&lon={lon}
```
Returns current weather for given coordinates

### Analyze Balloon
```
POST /api/analyze-balloon
Body: { "balloonId": number }
```
Returns 24-hour journey data and AI weather trend analysis

## Project Structure
```
my-react-app/
├── src/
│   ├── frontend/
│   │   ├── App.jsx
│   │   ├── BalloonMarker.jsx      # Main component
│   │   ├── BalloonMap.jsx         # Map visualization
│   │   └── BalloonAnalysis.jsx    # AI analysis
│   └── backend/
│       └── server.js               # Express API
├── package.json
└── .env
```

## Design Decisions

**Why OpenWeatherMap?**
Chose OpenWeatherMap for its free tier, comprehensive weather data, and reliable API. Provides all necessary atmospheric metrics (temperature, wind, pressure, humidity) needed for balloon flight analysis.

**Why On-Demand Weather Fetching?**
Implemented on-click weather fetching instead of preloading to minimize API calls and improve initial load time. With 100+ balloons, this reduces unnecessary requests while maintaining responsive UX.

**Why Gemini AI?**
Selected Google Gemini 2.0 Flash for its ability to analyze complex datasets and generate actionable insights. The model excels at identifying patterns across 24 hours of multi-dimensional weather data, providing valuable context that human operators might miss at scale.

## Future Enhancements

- Path visualization showing balloon trajectory
- Predictive modeling for balloon movement
- Aggregate constellation health dashboard
- Historical data comparison
- Export analysis reports

## Author

Aryan Aher

## License

This project was created as part of the WindBorne Systems technical challenge.
