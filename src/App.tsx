import React from 'react';
import { LoadScript } from '@react-google-maps/api';
import Dashboard from './components/Dashboard';
import './App.css';

// Google Maps API configuration
const GOOGLE_MAPS_API_KEY = 'AIzaSyAIysssd0f9bMelbkQRVfhSCjbq8lTw-98'; // Your Android API key
const GOOGLE_MAPS_LIBRARIES: ("places" | "geometry" | "drawing" | "visualization")[] = ['places'];

function App() {
  return (
    <div className="App">
      <LoadScript
        googleMapsApiKey={GOOGLE_MAPS_API_KEY}
        libraries={GOOGLE_MAPS_LIBRARIES}
        loadingElement={
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            fontSize: '18px',
            color: '#666'
          }}>
            🗺️ Loading Google Maps...
          </div>
        }
      >
        <Dashboard />
      </LoadScript>
    </div>
  );
}

export default App;