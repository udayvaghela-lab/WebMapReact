import React, { useCallback, useState } from 'react';
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from '@react-google-maps/api';
import './MapSection.css';

// Girnar location coordinates
const girnarLocation = {
  lat: 21.5178869,
  lng: 70.5502916
};

// Sample markers data
const sampleMarkers = [
  {
    id: 1,
    position: { lat: 21.5178869, lng: 70.5502916 },
    title: 'Girnar',
    description: 'Sacred mountain in Gujarat, India'
  },
  {
    id: 2,
    position: { lat: 21.5200, lng: 70.5450 },
    title: 'Girnar Base',
    description: 'Starting point for pilgrimage'
  }
];

// Map container style
const mapContainerStyle = {
  width: '100%',
  height: '300px'
};

// Map options
const mapOptions = {
  zoom: 13,
  center: girnarLocation,
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: true,
  mapTypeControl: true,
  fullscreenControl: true
};

const MapSection: React.FC = () => {


  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyAIysssd0f9bMelbkQRVfhSCjbq8lTw-98',
  });

  if (!isLoaded) {
    return <div className="h-full w-full flex items-center justify-center">Loading...</div>;
  }

  return (
    <section className="dashboard-section">
      <h2 className="section-title">Location Overview - Girnar</h2>
      <div className="map-container">
        <GoogleMap mapContainerStyle={mapContainerStyle} zoom={10}>
          <Marker draggable={true} position={sampleMarkers[0].position} />
        </GoogleMap>
      </div>
    </section>
  );
};

export default MapSection;