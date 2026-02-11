export const PROPERTY_TYPES = [
  "Land",
  "Plot",
  "Flat",
  "Villa",
  "Office",
  "Shop",
  "Warehouse",
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const SALE_MODES = ["Fresh", "Resale"] as const;
export type SaleMode = (typeof SALE_MODES)[number];

export const USAGES = ["Residential", "Commercial"] as const;
export type Usage = (typeof USAGES)[number];

export type Property = {
  id: number;
  title: string;
  type: PropertyType;
  saleMode: SaleMode;
  usage: Usage;
  price: number;
  area: number;
  city: string;
  locality: string;
  lat: number;
  lng: number;
  images: string[];
  description: string;
};

export type PropertyFilters = {
  type?: PropertyType | "";
  saleMode?: SaleMode | "";
  usage?: Usage | "";
  minPrice?: string;
  maxPrice?: string;
  q?: string;
};

export function buildPropertiesQuery(filters: PropertyFilters) {
  const params = new URLSearchParams();

  if (filters.type) params.set("type", filters.type);
  if (filters.saleMode) params.set("saleMode", filters.saleMode);
  if (filters.usage) params.set("usage", filters.usage);

  const min = (filters.minPrice ?? "").trim();
  const max = (filters.maxPrice ?? "").trim();
  const q = (filters.q ?? "").trim();

  if (min) params.set("minPrice", min);
  if (max) params.set("maxPrice", max);
  if (q) params.set("q", q);

  return params;
}

