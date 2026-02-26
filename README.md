# Vastu+Astro Alignment Checker

Production-ready full-stack prototype for deterministic Vastu + Astrology property scoring with floor-plan parsing stub, GIS adapter, and PDF report export.

## One-line deploy
`docker compose up --build`

## Project structure
- `backend/` Express + TypeScript API with scoring engine, adapters, storage, tests.
- `frontend/` React + Vite TypeScript UI for analysis and report rendering.
- `docker-compose.yml`, `Makefile`, `Procfile`, `k8s/deployment.yaml` for deployment workflows.

## Setup
1. Copy env: `cp .env.example .env`.
2. Install deps: `npm install`.
3. Run backend: `npm --workspace backend run dev`.
4. Run frontend: `npm --workspace frontend run dev`.

## Environment variables
- `PORT` backend port.
- `API_KEY` optional API key for `/api/v1/analyze/property` (send via `x-api-key`).
- `SWISSEPH_ENABLED` set `true` once Swiss Ephemeris binding is installed.
- `GOOGLE_MAPS_API_KEY`, `MAPBOX_TOKEN` for GIS adapters.
- `ROBOFLOW_API_KEY` for future floor-plan model.
- `VITE_API_BASE_URL` frontend API base URL.

## Run tests and checks
- `npm test`
- `npm run lint`

## API summary
- `POST /api/v1/analyze/property`
- `POST /api/v1/astro/chart`
- `POST /api/v1/parse/floorplan`
- `GET /api/v1/remedies?issue=ENTRANCE_WEST`
- `GET /api/v1/analyze/report/:id/pdf`
- `DELETE /api/v1/analyze/report/:id`

## Swiss Ephemeris swap-in
`backend/src/services/astro/adapter.ts` is structured with a fallback path. Replace placeholder section with actual `swisseph` calls (`swe_calc_ut`, `swe_houses_ex`) and keep output typed via `AstroMetrics`.

## GIS adapter swap-in
Replace `getGeoData` in `backend/src/services/gis/adapter.ts` with Google Maps Geocoding/Elevation or Mapbox requests while preserving the `GeoData` interface.

## Floor-plan model swap-in
`backend/src/services/floorplan/parser.ts` contains:
- `stubParser` deterministic for tests.
- `yoloParser` placeholder for Roboflow/YOLO.

To upgrade: add model inference client in `yoloParser`, map detections to `ParsedRoom[]`, and choose parser by feature flag.

## cURL examples

### 1) Analyze property (basic)
```bash
curl -X POST http://localhost:8080/api/v1/analyze/property \
  -H 'Content-Type: application/json' \
  -d '{
    "property": {
      "type":"flat",
      "latitude": 28.7041,
      "longitude": 77.1025,
      "facing":"E",
      "mainEntranceDirection":"E",
      "kitchenDirection":"SE",
      "masterBedroomDirection":"SW",
      "toilets":[{"location":"NW"}],
      "plotShape":"rectangular",
      "nearby":{"temple":true,"tJunction":false,"cemetery":false,"highTensionLine":false}
    },
    "user": {"name":"Rahul Kumar", "dob":"1990-04-12", "timeOfBirth":"06:30", "placeOfBirth":"Delhi"},
    "options":{"includeAstro":true,"includeFloorPlanParse":false}
  }'
```

Sample response JSON:
```json
{
  "id": "2f8fcb18-6f65-4782-8a22-58827cb95f8c",
  "overallScore": 82,
  "components": {
    "structuralVastuScore": 100,
    "directionalEnergyScore": 100,
    "astroCompatibilityScore": 52,
    "environmentalScore": 80
  },
  "riskIndex": "low",
  "recommendations": [],
  "explanation": "Overall alignment is low.  Astro compatibility is 52.",
  "raw": {
    "astro": {"lagna":"Aries","moonSign":"Gemini","fourthHouseStrength":62},
    "scoringBreakdown": {"structuralPenalty":0}
  }
}
```

### 2) Analyze with floorplan parse stub
```bash
curl -X POST http://localhost:8080/api/v1/analyze/property \
  -H 'Content-Type: application/json' \
  -d '{
    "property": {
      "type":"villa",
      "facing":"N",
      "kitchenDirection":"SE",
      "toilets":[{"location":"NE"}],
      "nearby":{"tJunction":true,"cemetery":false,"highTensionLine":false}
    },
    "options":{"includeAstro":false,"includeFloorPlanParse":true},
    "floorPlanImage":"data:image/png;base64,AAA..."
  }'
```

Sample response JSON:
```json
{
  "id": "5da8f6c8-92b1-4c30-b77f-df6374b89aa0",
  "overallScore": 62,
  "components": {
    "structuralVastuScore": 85,
    "directionalEnergyScore": 70,
    "astroCompatibilityScore": 60,
    "environmentalScore": 80
  },
  "riskIndex": "medium",
  "recommendations": [
    {"type":"soft","description":"Use non-invasive balancing remedies (salt bowl, copper strip, direction-safe colors).","costEstimate":500,"effectivenessPct":35}
  ],
  "raw": {
    "floorPlanParse": {
      "rooms":[{"roomType":"kitchen","estimatedDirection":"SE","confidence":0.9}],
      "parseConfidence":0.89
    }
  }
}
```

## Security and privacy notes
- PII is minimally stored in local datastore and can be soft deleted via `DELETE /api/v1/analyze/report/:id`.
- Validate and sanitize all request bodies with Zod.
- Use HTTPS and a proper secret manager in production.
