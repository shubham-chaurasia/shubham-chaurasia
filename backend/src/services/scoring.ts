/** Purpose: Deterministic scoring engine implementing Vastu+Astro rule weights. */
import type { AnalyzeRequest, AnalyzeResponse, Remedy } from '../types/api.js';
import type { AstroMetrics } from './astro/types.js';
import type { GeoData } from './gis/adapter.js';

const recommendedFacing: Record<AnalyzeRequest['property']['type'], string[]> = {
  flat: ['E', 'N', 'NE'],
  plot: ['N', 'E'],
  villa: ['E', 'NE', 'N'],
  commercial: ['N', 'NW', 'E']
};

export interface ComputeInput {
  property: AnalyzeRequest['property'];
  user?: AnalyzeRequest['user'];
  floorPlanParse?: unknown;
  geodata?: GeoData;
  astro?: AstroMetrics;
}

/** Compute reproducible report using fixed penalties and weighted formula. */
export function computeReport(input: ComputeInput): Omit<AnalyzeResponse, 'id'> {
  let structural = 100;
  let directional = 100;
  let environmental = 100;
  let structuralPenalty = 0;
  const notes: string[] = [];
  const recommendations: Remedy[] = [];

  const neToilet = input.property.toilets.some((t) => ['NE', 'CENTER'].includes(t.location.toUpperCase()));
  if (neToilet) { structural -= 25; structuralPenalty += 25; notes.push('Toilet in NE/center reduces structural harmony.'); }

  if ((input.property.kitchenDirection ?? '').toUpperCase() === 'NE') {
    structural -= 20; structuralPenalty += 20; notes.push('Kitchen in NE penalized.');
  }

  if (['SE', 'SOUTH', 'S'].includes((input.property.kitchenDirection ?? '').toUpperCase())) structural += 10;
  if (input.property.plotShape === 'square') structural += 8;
  if (input.property.plotShape === 'irregular') { structural -= 10; structuralPenalty += 10; }
  structural = Math.max(0, Math.min(100, structural));

  const facing = (input.property.facing ?? '').toUpperCase();
  if (!recommendedFacing[input.property.type].includes(facing)) directional -= 15;
  if (input.property.nearby?.tJunction) directional -= 30;
  if (input.property.nearby?.highTensionLine) directional -= 50;
  if (input.property.nearby?.cemetery) directional -= 25;
  directional = Math.max(0, Math.min(100, directional));

  if (input.geodata?.floodRisk === 'high') environmental -= 40;
  else if (input.geodata?.floodRisk === 'medium') environmental -= 20;
  if ((input.geodata?.elevation ?? 0) < 5) environmental -= 10;
  environmental = Math.max(0, Math.min(100, Math.round((environmental + (input.geodata?.amenitiesScore ?? 70)) / 2)));

  let astroScore = 60;
  if (input.astro) {
    astroScore = input.astro.fourthHouseStrength;
    if (input.astro.marsAfflictsFourth) astroScore -= 20;
    if (input.astro.supportiveDasha) astroScore += 10;
    astroScore = Math.max(0, Math.min(100, astroScore));
  }

  const overallScore = Math.round((structural * 0.4) + (directional * 0.2) + (astroScore * 0.3) + (environmental * 0.1));
  const riskIndex = overallScore >= 80 ? 'low' : overallScore >= 60 ? 'medium' : 'high';

  if (structuralPenalty > 0) {
    recommendations.push({ type: 'soft', description: 'Use non-invasive balancing remedies (salt bowl, copper strip, direction-safe colors).', costEstimate: 500, effectivenessPct: 35 });
  }
  if (structuralPenalty > 30) {
    recommendations.push({ type: 'hard', description: 'Plan civil reconfiguration of affected zone entrances or utilities.', costEstimate: 20000, effectivenessPct: 70 });
  }
  if (astroScore < 50) {
    recommendations.push({ type: 'soft', description: 'Schedule purchase/registration in favorable months and avoid adverse Mahadasha windows.', effectivenessPct: 50 });
  }

  const explanation = `Overall alignment is ${riskIndex}. ${notes.join(' ')} Astro compatibility is ${astroScore}.`;

  return {
    overallScore,
    components: {
      structuralVastuScore: structural,
      directionalEnergyScore: directional,
      astroCompatibilityScore: astroScore,
      environmentalScore: environmental
    },
    riskIndex,
    recommendations,
    explanation,
    raw: {
      astro: input.astro,
      floorPlanParse: input.floorPlanParse,
      geodata: input.geodata,
      astroConfidence: input.astro?.confidence,
      scoringBreakdown: { structuralPenalty, notes, weighted: { structural: 0.4, directional: 0.2, astro: 0.3, environmental: 0.1 } }
    }
  };
}
