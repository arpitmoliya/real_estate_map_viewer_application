import properties from "@/data/properties.json";
import type { Property, PropertyType, SaleMode, Usage } from "@/lib/property";

function isPropertyType(value: string): value is PropertyType {
  return (
    value === "Land" ||
    value === "Plot" ||
    value === "Flat" ||
    value === "Villa" ||
    value === "Office" ||
    value === "Shop" ||
    value === "Warehouse"
  );
}

function isSaleMode(value: string): value is SaleMode {
  return value === "Fresh" || value === "Resale";
}

function isUsage(value: string): value is Usage {
  return value === "Residential" || value === "Commercial";
}

function parseNumber(value: string | null) {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const typeParam = searchParams.get("type");
  const saleModeParam = searchParams.get("saleMode");
  const usageParam = searchParams.get("usage");
  const minPrice = parseNumber(searchParams.get("minPrice"));
  const maxPrice = parseNumber(searchParams.get("maxPrice"));
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();

  let list = (properties as Property[]).slice();

  if (typeParam && isPropertyType(typeParam)) {
    list = list.filter((p) => p.type === typeParam);
  }

  if (saleModeParam && isSaleMode(saleModeParam)) {
    list = list.filter((p) => p.saleMode === saleModeParam);
  }

  if (usageParam && isUsage(usageParam)) {
    list = list.filter((p) => p.usage === usageParam);
  }

  if (typeof minPrice === "number") {
    list = list.filter((p) => p.price >= minPrice);
  }

  if (typeof maxPrice === "number") {
    list = list.filter((p) => p.price <= maxPrice);
  }

  if (q) {
    list = list.filter((p) => {
      const hay = `${p.title} ${p.locality} ${p.city}`.toLowerCase();
      return hay.includes(q);
    });
  }

  return Response.json(list);
}

