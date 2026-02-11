"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";

import { Filters } from "@/components/Filters";
import { EnquiryModal } from "@/components/EnquiryModal";
import { buildPropertiesQuery, type Property, type PropertyFilters } from "@/lib/property";
import styles from "./page.module.css";

const PropertyMap = dynamic(() => import("@/components/PropertyMap"), {
  ssr: false,
  loading: () => <div className={styles.status}>Loading map…</div>,
});

export default function Home() {
  const defaultFilters: PropertyFilters = {
    type: "",
    saleMode: "",
    usage: "",
    minPrice: "",
    maxPrice: "",
    q: "",
  };

  const [filters, setFilters] = useState<PropertyFilters>(defaultFilters);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Property | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const queryString = useMemo(() => {
    const params = buildPropertiesQuery(filters);
    const qs = params.toString();
    return qs ? `?${qs}` : "";
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/properties${queryString}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Failed to load properties");
        const data = (await res.json()) as Property[];
        setProperties(data);
      } catch (err) {
        if ((err as { name?: string } | null)?.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => {
      controller.abort();
      clearTimeout(t);
    };
  }, [queryString]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.title}>Real Estate Map Viewer</div>
          <div className={styles.subtitle}>
            Explore properties on map • Apply filters • Send enquiry
          </div>
        </div>
        <div className={styles.pill}>
          {loading ? "Loading…" : `${properties.length} result(s)`}
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <Filters
            value={filters}
            onChange={setFilters}
            onReset={() => setFilters(defaultFilters)}
          />
        </aside>

        <main className={styles.content}>
          {error ? <div className={styles.status}>Error: {error}</div> : null}
          {!error && loading ? (
            <div className={styles.status}>Loading properties…</div>
          ) : null}

          <div className={styles.mapShell}>
            <PropertyMap
              properties={properties}
              onSelect={setSelected}
              onSendEnquiry={(p) => {
                setSelected(p);
                setEnquiryOpen(true);
              }}
            />
          </div>
        </main>
      </div>

      <EnquiryModal
        open={enquiryOpen}
        property={selected}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
