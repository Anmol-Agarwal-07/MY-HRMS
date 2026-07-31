import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
  ZoomControl,
} from "react-leaflet";
import { useState, useMemo, useEffect } from "react";
import L, {
  type LeafletMouseEvent,
  type LeafletEvent,
  type LatLngTuple,
} from "leaflet";
import "leaflet/dist/leaflet.css";
import { COLORS } from "@/themes";

const defaultIcon = L.icon({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});
L.Marker.prototype.options.icon = defaultIcon;

interface LocationValue {
  lat: number;
  lng: number;
  address: string;
}

interface Props {
  value: LocationValue;
  onChange: (val: LocationValue) => void;
}

interface Suggestion {
  lat: string;
  lon: string;
  display_name: string;
}

const reverseGeocode = async (lat: number, lng: number) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
    );
    const data = await res.json();
    return data.display_name || "";
  } catch {
    return "";
  }
};

const ChangeMapView = ({ center }: { center: LatLngTuple }) => {
  const map = useMap();
  map.flyTo(center, 13);
  return null;
};

const LocationMarker = ({ value, onChange }: Props) => {
  const [position, setPosition] = useState<LatLngTuple>([
    value.lat || 28.6139,
    value.lng || 77.209,
  ]);

  useMapEvents({
    click: async (e: LeafletMouseEvent) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;

      setPosition([lat, lng]);

      const address = await reverseGeocode(lat, lng);
      onChange({ lat, lng, address });
    },
  });

  return (
    <Marker
      position={position}
      draggable
      eventHandlers={{
        dragend: async (e: LeafletEvent) => {
          const marker = e.target as L.Marker;
          const latlng = marker.getLatLng();

          const lat = latlng.lat;
          const lng = latlng.lng;

          setPosition([lat, lng]);

          const address = await reverseGeocode(lat, lng);
          onChange({ lat, lng, address });
        },
      }}
    />
  );
};

const MapPicker = ({ value, onChange }: Props) => {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const center: LatLngTuple = useMemo(
    () => [value.lat || 28.6139, value.lng || 77.209],
    [value.lat, value.lng],
  );

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!search.trim()) {
        setSuggestions([]);
        return;
      }
      try {
        setLoading(true);
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            search,
          )}&limit=5`,
        );
        const data: Suggestion[] = await res.json();
        setSuggestions(data);
        setShowDropdown(true);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [search]);

  const handleSelect = (item: Suggestion) => {
    const lat = parseFloat(item.lat);
    const lng = parseFloat(item.lon);

    onChange({
      lat,
      lng,
      address: item.display_name,
    });

    setSearch("");
    setSuggestions([]);
    setShowDropdown(false);
  };

  return (
    <div style={{ position: "relative" }}>
      <input
        type="text"
        placeholder="Search and select location"
        value={search}
        onFocus={() => setShowDropdown(true)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "4px",
        }}
      />
      {showDropdown && suggestions.length > 0 && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            background: COLORS.BACKGROUND.PAPER,
            border: "1px solid #ccc",
            maxHeight: "200px",
            overflowY: "auto",
            zIndex: 1000,
          }}
        >
          {suggestions.map((item, index) => (
            <div
              key={index}
              onMouseDown={() => handleSelect(item)}
              style={{
                padding: "8px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {item.display_name}
            </div>
          ))}
        </div>
      )}
      {loading && (
        <div style={{ fontSize: 12, marginBottom: 4 }}>Searching...</div>
      )}
      <MapContainer
        center={center}
        zoom={13}
        zoomControl={false}
        style={{ height: "300px", width: "100%" }}
      >
        <ZoomControl position="bottomright" />
        <ChangeMapView center={center} />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <LocationMarker value={value} onChange={onChange} />
      </MapContainer>
      <div style={{ marginTop: 8, fontSize: 12 }}>
        <strong>Selected Address:</strong> {value.address || "None"}
      </div>
    </div>
  );
};

export default MapPicker;
