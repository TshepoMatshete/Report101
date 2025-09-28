'use client';
import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Report } from '../Types';
import ReportForm from './ReportForm';

function getMarkerIcon(color: string) {
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
}

function getColor(severity: string) {
  switch (severity) {
    case 'low': return 'blue';
    case 'medium': return 'orange';
    case 'high': return 'red';
    default: return 'gray';
  }
}

// Component to handle map clicks
function ClickHandler({ onClick }: { onClick: (latlng: { lat: number; lng: number }) => void }) {
  useMapEvents({
    click(e) {
      onClick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

interface Props {
  reports: Report[];
  onAddReport: (report: Omit<Report, 'id'>) => void;
}

export default function MapView({ reports, onAddReport }: Props) {
  const [newReportLocation, setNewReportLocation] = useState<{ lat: number; lng: number } | null>(null);

  const handleSubmit = (data: Omit<Report, 'id'>) => {
    if (!newReportLocation) return;
    onAddReport({ ...data, location: newReportLocation });
    setNewReportLocation(null);
  };

  const center = reports.length > 0
    ? [reports[0].location.lat, reports[0].location.lng]
    : [-26.2041, 28.0473]; // default to Johannesburg

  return (
    <MapContainer center={center as [number, number]} zoom={12} style={{ height: '500px', width: '100%' }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Existing reports */}
      {reports.map((r) => (
        <Marker
          key={r.id}
          position={[r.location.lat, r.location.lng]}
          icon={getMarkerIcon(getColor(r.severity))}
        >
          <Popup>
            <div className="space-y-1 max-w-xs">
              <div className="font-semibold capitalize">{r.category}</div>
              <div className="text-sm whitespace-pre-line">{r.description}</div>
              <div className="text-xs text-gray-500">Severity: {r.severity}</div>
              <div className="text-xs text-gray-500">Status: {r.status}</div>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* New report popup */}
      {newReportLocation && (
        <Marker
          position={[newReportLocation.lat, newReportLocation.lng]}
          icon={getMarkerIcon('green')}
        >
          <Popup
            eventHandlers={{ popupclose: () => setNewReportLocation(null) }}
          >
            <ReportForm onSubmit={handleSubmit} initialLocation={newReportLocation} />
          </Popup>
        </Marker>
      )}

      {/* Click handler */}
      <ClickHandler onClick={(latlng) => setNewReportLocation(latlng)} />
    </MapContainer>
  );
}

