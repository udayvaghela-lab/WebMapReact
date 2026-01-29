import React, { useCallback, useState } from 'react';
import { GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';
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
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
    console.log('Google Map loaded successfully with @react-google-maps/api');
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const centerOnGirnar = () => {
    if (map) {
      map.setCenter(girnarLocation);
      map.setZoom(13);
    }
  };

  return (
    <section className="dashboard-section">
      <h2 className="section-title">Location Overview - Girnar</h2>
      <div className="map-container">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={girnarLocation}
          zoom={13}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={mapOptions}
        >
          {/* Render markers */}
          {sampleMarkers.map((marker) => (
            <Marker
              key={marker.id}
              position={marker.position}
              title={marker.title}
              onClick={() => setSelectedMarker(marker.id)}
            />
          ))}

          {/* Render info window for selected marker */}
          {selectedMarker && (
            <InfoWindow
              position={sampleMarkers.find(m => m.id === selectedMarker)?.position}
              onCloseClick={() => setSelectedMarker(null)}
            >
              <div className="info-window">
                <h3 className="info-title">
                  {sampleMarkers.find(m => m.id === selectedMarker)?.title}
                </h3>
                <p className="info-description">
                  {sampleMarkers.find(m => m.id === selectedMarker)?.description}
                </p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {/* Custom control button */}
        <button className="center-button" onClick={centerOnGirnar}>
          📍 Center on Girnar
        </button>
      </div>
    </section>
  );
};

export default MapSection;