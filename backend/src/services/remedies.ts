/** Purpose: Remedy catalog and issue lookup endpoint service. */
import type { Remedy } from '../types/api.js';

const remedyMap: Record<string, Remedy[]> = {
  ENTRANCE_WEST: [
    { type: 'soft', description: 'Install Om/Sun symbol near entrance and maintain bright lighting.', costEstimate: 800, effectivenessPct: 40 },
    { type: 'hard', description: 'Reorient main entry door opening to East/North where feasible.', costEstimate: 35000, effectivenessPct: 72 }
  ],
  KITCHEN_NORTH: [
    { type: 'soft', description: 'Use red accents and keep stove in SE corner within kitchen.', costEstimate: 1200, effectivenessPct: 45 }
  ],
  BEDROOM_SOUTHWEST_TOILET: [
    { type: 'soft', description: 'Keep toilet door closed and place sea-salt bowl weekly.', costEstimate: 500, effectivenessPct: 35 }
  ]
};

export function getRemedies(issueCode: string): Remedy[] {
  return (remedyMap[issueCode] ?? []).sort((a, b) => (a.costEstimate ?? 0) - (b.costEstimate ?? 0));
}
