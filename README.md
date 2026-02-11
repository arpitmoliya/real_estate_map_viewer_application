## Real Estate Map Viewer (Next.js + Leaflet)

Minimal property discovery UI:
- Interactive map (Leaflet + OpenStreetMap) with markers + popups
- Filters (type, sale mode, usage, budget min/max, location search)
- Property details drawer (photos, title, price, area, locality/city, lat/lng, categories, description)
- Enquiry modal (mock saved via API route)

### Tech
- Next.js (App Router) + React + TypeScript
- Leaflet + React-Leaflet
- Sample data: `src/data/properties.json`

### Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### API routes

#### GET `/api/properties`
Returns property list (optionally filtered via query params):
- `type`: Land | Plot | Flat | Villa | Office | Shop | Warehouse
- `saleMode`: Fresh | Resale
- `usage`: Residential | Commercial
- `minPrice`: number
- `maxPrice`: number
- `q`: text search over title/locality/city

Example:

`/api/properties?type=Flat&usage=Residential&minPrice=5000000&q=mumbai`

#### POST `/api/enquiry`
Mock enquiry submit. Logs payload to server console.

Body JSON:

```json
{
  "propertyId": 1,
  "name": "John",
  "mobile": "9999999999",
  "email": "john@example.com",
  "message": "Interested in the property."
}
```
