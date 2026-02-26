/** Purpose: GIS adapter abstraction with local stub implementation. */
export interface GeoData {
  elevation: number;
  floodRisk: 'low'|'medium'|'high'|'unknown';
  amenitiesScore: number;
}

/** Fetch geodata from provider; default local stub for offline development. */
export async function getGeoData(_input: { latitude?: number; longitude?: number; address?: string }): Promise<GeoData> {
  return { elevation: 0, floodRisk: 'unknown', amenitiesScore: 70 };
}
