"use client";

import type { Property } from "@/lib/property";
import { formatINR } from "@/lib/format";
import styles from "./propertyDetailsDrawer.module.css";

type Props = {
  property: Property | null;
  onClose: () => void;
  onSendEnquiry: (property: Property) => void;
};

export function PropertyDetailsDrawer({
  property,
  onClose,
  onSendEnquiry,
}: Props) {
  if (!property) return null;

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true">
      <button
        type="button"
        className={styles.scrim}
        aria-label="Close details"
        onClick={onClose}
      />
      <div className={styles.drawer} aria-label="Property details">
        <div className={styles.top}>
          <div className={styles.topLeft}>
            <div className={styles.kicker}>Property Details</div>
            <h3 className={styles.title}>{property.title}</h3>
            <div className={styles.price}>{formatINR(property.price)}</div>
          </div>
          <button type="button" className={styles.close} onClick={onClose}>
            Close
          </button>
        </div>

        <div className={styles.images}>
          {(property.images?.length ? property.images : ["/dummy/property.svg"]).map(
            (src, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${property.id}-${idx}`}
                src={src}
                alt={`${property.title} photo ${idx + 1}`}
                className={styles.image}
              />
            ),
          )}
        </div>

        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.label}>Area</div>
            <div className={styles.value}>{property.area} sq ft</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Locality</div>
            <div className={styles.value}>
              {property.locality}, {property.city}
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Coordinates</div>
            <div className={styles.value}>
              {property.lat}, {property.lng}
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Category</div>
            <div className={styles.value}>
              {property.type} • {property.saleMode} • {property.usage}
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>Description</div>
          <p className={styles.desc}>{property.description}</p>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primary}
            onClick={() => onSendEnquiry(property)}
          >
            Send Enquiry
          </button>
        </div>
      </div>
    </div>
  );
}

