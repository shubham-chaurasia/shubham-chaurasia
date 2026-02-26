/** Purpose: Swiss Ephemeris adapter with mock fallback for offline/test use. */
import type { AstroMetrics } from './types.js';

const signs = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];

/**
 * Compute horoscope-derived metrics. Uses deterministic mock when Swiss Ephemeris is unavailable.
 */
export async function computeAstroMetrics(input: { dob: string; timeOfBirth?: string; placeOfBirth: string }): Promise<AstroMetrics> {
  const hasBirthTime = Boolean(input.timeOfBirth && input.timeOfBirth !== 'unknown');

  try {
    // Placeholder for swisseph integration.
    // Example future integration: import swisseph and call swe_calc_ut.
    if (process.env.SWISSEPH_ENABLED !== 'true') {
      throw new Error('ephemeris_unavailable');
    }
    return {
      lagna: 'Aries',
      moonSign: 'Gemini',
      fourthHouseStrength: 68,
      marsAfflictsFourth: false,
      supportiveDasha: true,
      confidence: hasBirthTime ? 'high' : 'low'
    };
  } catch {
    const day = Number(input.dob.split('-')[2] ?? 1);
    const idx = day % signs.length;
    return {
      lagna: signs[idx],
      moonSign: signs[(idx + 2) % signs.length],
      fourthHouseStrength: hasBirthTime ? 62 : 54,
      marsAfflictsFourth: idx % 3 === 0,
      supportiveDasha: idx % 2 === 0,
      confidence: hasBirthTime ? 'medium' : 'low',
      notes: 'ephemeris_unavailable'
    };
  }
}
