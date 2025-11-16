import { useState } from 'react';
import ReactMarkdown from "react-markdown";

export default function BalloonAnalysis() {
  const [balloonId, setBalloonId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  const handleAnalyze = async () => {
    if (!balloonId) return;
    
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch(`${API_URL}/api/analyze-balloon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ balloonId: parseInt(balloonId) })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setResult(data);
      } else {
        setError(data.error);
      }
    } catch (e) {
      setError('Failed to analyze balloon');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', border: '1px solid #ccc', margin: '1rem 0' }}>
      <h3>Balloon Weather Trend Analysis</h3>
      
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input
          type="number"
          placeholder="Enter Balloon ID"
          value={balloonId}
          onChange={(e) => setBalloonId(e.target.value)}
          style={{ padding: '0.5rem', width: '200px' }}
        />
        <button 
          onClick={handleAnalyze}
          disabled={loading || !balloonId}
          style={{ padding: '0.5rem 1rem' }}
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>
      
      {error && (
        <div style={{ color: 'red', marginTop: '1rem' }}>{error}</div>
      )}
      
      {result && (
        <div style={{ marginTop: '2rem' }}>
          <h4>Weather Trend Analysis</h4>
        <div style={{backgroundColor:"whitesmoke", padding:"2rem"}}>  <ReactMarkdown>{result.analysis}</ReactMarkdown></div>
        
          
          <h4 style={{ marginTop: '2rem' }}>24-Hour Journey Data</h4>
          <div style={{ maxHeight: '300px', overflow: 'auto' }}>
            {result.balloonHistory.map((point, idx) => (
              <div key={idx} style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>
                <strong>Hour {point.hour}:</strong> {point.temp}°C, {point.conditions} | 
                Lat: {point.lat.toFixed(2)}, Lon: {point.lon.toFixed(2)}, Alt: {point.altitude.toFixed(2)}km
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}