import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';

const balloonIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export default function BalloonMap({ balloons }) {
  const [weatherCache, setWeatherCache] = useState({});
  const [loadingWeather, setLoadingWeather] = useState({});

  const fetchWeather = async (balloonId, lat, lon) => {
    if (loadingWeather[balloonId] || weatherCache[balloonId]) return;
    
    setLoadingWeather(prev => ({ ...prev, [balloonId]: true }));
    
    try {
      const res = await fetch(
        `${API_URL}/api/weather?lat=${lat}&lon=${lon}`
      );
      const weather = await res.json();
      setWeatherCache(prev => ({ ...prev, [balloonId]: weather }));
    } catch (e) {
      console.error('Weather error:', e);
    } finally {
      setLoadingWeather(prev => ({ ...prev, [balloonId]: false }));
    }
  };

  if (!balloons || balloons.length === 0) {
    return <div>No balloons to display</div>;
  }

  const center = [balloons[0].lat, balloons[0].lon];

  return (
    <MapContainer 
      center={center} 
      zoom={2} 
      style={{ height: '600px', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      
      {balloons.map((balloon) => (
        <Marker 
          key={balloon.id} 
          position={[balloon.lat, balloon.lon]} 
          icon={balloonIcon}
          eventHandlers={{
            click: () => fetchWeather(balloon.id, balloon.lat, balloon.lon)
          }}
        >
          <Popup>
            <div>
              <strong>Balloon {balloon.id + 1}</strong>
              <p>Lat: {balloon.lat.toFixed(2)}, Lon: {balloon.lon.toFixed(2)}</p>
              <p>Altitude: {balloon.altitude.toFixed(2)} km</p>
              
              {loadingWeather[balloon.id] && <p>Loading weather...</p>}
              
              {weatherCache[balloon.id] && (
                <div>
                  <hr />
                  <p>Temperature: {weatherCache[balloon.id].temp}°C</p>
                  <p>Conditions: {weatherCache[balloon.id].conditions}</p>
                  <p>Wind Speed: {weatherCache[balloon.id].windSpeed} m/s</p>
                </div>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}