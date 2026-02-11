"use client";

import {
  PROPERTY_TYPES,
  SALE_MODES,
  USAGES,
  type PropertyType,
  type SaleMode,
  type Usage,
  type PropertyFilters,
} from "@/lib/property";
import styles from "./filters.module.css";

type Props = {
  value: PropertyFilters;
  onChange: (next: PropertyFilters) => void;
  onReset: () => void;
};

export function Filters({ value, onChange, onReset }: Props) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filters</h2>
        <button type="button" className={styles.reset} onClick={onReset}>
          Reset all
        </button>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>Property Type</span>
        <select
          className={styles.input}
          value={value.type ?? ""}
          onChange={(e) =>
            onChange({ ...value, type: e.target.value as PropertyType | "" })
          }
        >
          <option value="">All</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Sale Mode</span>
        <select
          className={styles.input}
          value={value.saleMode ?? ""}
          onChange={(e) =>
            onChange({ ...value, saleMode: e.target.value as SaleMode | "" })
          }
        >
          <option value="">All</option>
          {SALE_MODES.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Usage</span>
        <select
          className={styles.input}
          value={value.usage ?? ""}
          onChange={(e) =>
            onChange({ ...value, usage: e.target.value as Usage | "" })
          }
        >
          <option value="">All</option>
          {USAGES.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Min Budget (₹)</span>
        <input
          className={styles.input}
          inputMode="numeric"
          placeholder="e.g. 5000000"
          value={value.minPrice ?? ""}
          onChange={(e) => onChange({ ...value, minPrice: e.target.value })}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Max Budget (₹)</span>
        <input
          className={styles.input}
          inputMode="numeric"
          placeholder="e.g. 20000000"
          value={value.maxPrice ?? ""}
          onChange={(e) => onChange({ ...value, maxPrice: e.target.value })}
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Location Search</span>
        <input
          className={styles.input}
          placeholder="Search by title, locality, city..."
          value={value.q ?? ""}
          onChange={(e) => onChange({ ...value, q: e.target.value })}
        />
      </label>
    </div>
  );
}

