import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { useState, useRef, useMemo } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon not showing
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

interface MapComponentProps {
  pickupCoords: [number, number];
  dropoffCoords: [number, number];
}

function DraggableMarker({ initialPosition, popupText }: { initialPosition: [number, number]; popupText: string }) {
  const [position, setPosition] = useState(initialPosition);
  const markerRef = useRef<L.Marker>(null);
  const eventHandlers = useMemo(
    () => ({
      dragend() {
        const marker = markerRef.current;
        if (marker != null) {
          setPosition(marker.getLatLng().toArray() as [number, number]);
        }
      },
    }),
    [],
  );

  return (
    <Marker
      draggable={true}
      eventHandlers={eventHandlers}
      position={position}
      ref={markerRef}>
      <Popup>{popupText}</Popup>
    </Marker>
  );
}

export default function MapComponent({ pickupCoords, dropoffCoords }: MapComponentProps) {
  return (
    <MapContainer center={pickupCoords} zoom={13} scrollWheelZoom={false} className="h-96 w-full rounded-lg shadow-md">
      <TileLayer
        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <DraggableMarker initialPosition={pickupCoords} popupText="Pickup Location" />
      <DraggableMarker initialPosition={dropoffCoords} popupText="Dropoff Location" />
    </MapContainer>
  );
}
