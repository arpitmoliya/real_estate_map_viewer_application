"use client";

import "leaflet/dist/leaflet.css";

import L from "leaflet";
import { useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

import type { Property } from "@/lib/property";
import { formatINR } from "@/lib/format";
import styles from "./propertyMap.module.css";

// Fix default marker icon paths for Next.js by pointing to public assets.
// (We copy these into /public/leaflet/)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  iconUrl: "/leaflet/marker-icon.png",
  shadowUrl: "/leaflet/marker-shadow.png",
});

type Props = {
  properties: Property[];
  onSelect: (property: Property) => void;
  onSendEnquiry: (property: Property) => void;
};

export default function PropertyMap({ properties, onSelect, onSendEnquiry }: Props) {
  const defaultCenter: [number, number] = [20.5937, 78.9629]; // India
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className={styles.wrap}>
      <MapContainer
        center={defaultCenter}
        zoom={5}
        scrollWheelZoom
        closePopupOnClick={false}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {properties.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]}>
            <Popup
              autoClose={false}
              closeOnClick={false}
              eventHandlers={{
                remove: () => {
                  setExpandedId((cur) => (cur === p.id ? null : cur));
                },
              }}
            >
              {expandedId === p.id ? (
                <div className={styles.popup}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images?.[0] || "/dummy/property.svg"}
                    alt={p.title}
                    className={styles.popupImage}
                  />

                  <div className={styles.popupTitle}>{p.title}</div>
                  <div className={styles.popupSub}>
                    <div>
                      <strong>{formatINR(p.price)}</strong> • {p.area} sq ft
                    </div>
                    <div>
                      {p.locality}, {p.city}
                    </div>
                    <div>
                      Lat/Lng: {p.lat}, {p.lng}
                    </div>
                    <div>
                      {p.type} • {p.saleMode} • {p.usage}
                    </div>
                  </div>

                  <div className={styles.popupDesc}>{p.description}</div>

                  <div className={styles.popupActions}>
                    <button
                      type="button"
                      className={styles.popupPrimary}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSelect(p);
                        onSendEnquiry(p);
                      }}
                    >
                      Send Enquiry
                    </button>
                    <button
                      type="button"
                      className={styles.popupSecondary}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setExpandedId(null);
                      }}
                    >
                      Back
                    </button>
                  </div>
                </div>
              ) : (
                <div className={styles.popup}>
                  <div className={styles.popupTitle}>{p.title}</div>
                  <div className={styles.popupSub}>{formatINR(p.price)}</div>
                  <button
                    type="button"
                    className={styles.popupBtn}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onSelect(p);
                      setExpandedId(p.id);
                    }}
                  >
                    View Details
                  </button>
                </div>
              )}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

