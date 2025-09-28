'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { Report } from '../Types';

// Dynamically import react-leaflet components
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

const L = typeof window !== 'undefined' ? require('leaflet') : null;

// Fix default icon paths
if (L) {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png')
  });
}

export default function MapClient({ reports }: { reports: Report[] }) {
  if (!L) return null; // render nothing on server

  const center = reports.length > 0 ? [reports[0].location.lat, reports[0].location.lng] : [-26.2041, 28.0473];

  return (
    <MapContainer center={center as [number, number]} zoom={12} style={{ height: '400px', width: '100%' }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {reports.map((r) => (
        <Marker key={r.id} position={[r.location.lat, r.location.lng]}>
          <Popup>
            <div className="space-y-1">
              <div className="font-semibold capitalize">{r.category}</div>
              <div className="text-sm">{r.description}</div>
              <div className="text-xs text-gray-500">Severity: {r.severity}</div>
              <div className="text-xs text-gray-500">Status: {r.status}</div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
