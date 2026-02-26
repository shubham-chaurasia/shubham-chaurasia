/** Purpose: Shared API types for requests and responses. */
export type CardinalDirection = 'N'|'NE'|'E'|'SE'|'S'|'SW'|'W'|'NW';

export interface AnalyzeRequest {
  property: {
    type: 'flat'|'plot'|'villa'|'commercial';
    address?: string;
    latitude?: number;
    longitude?: number;
    facing?: CardinalDirection;
    mainEntranceDirection?: string;
    kitchenDirection?: string;
    masterBedroomDirection?: string;
    toilets: Array<{location: string}>;
    plotShape?: 'square'|'rectangular'|'irregular';
    floors?: { floorNumber:number; totalFloors:number } | null;
    nearby?: { temple?: boolean; cemetery?: boolean; highTensionLine?: boolean; tJunction?: boolean };
  };
  user?: {
    name?: string;
    dob?: string;
    timeOfBirth?: string;
    placeOfBirth?: string;
  };
  options?: { includeAstro?: boolean; includeFloorPlanParse?: boolean };
  floorPlanImage?: string;
}

export interface Remedy {
  type: 'soft'|'hard';
  description: string;
  costEstimate?: number;
  effectivenessPct: number;
}

export interface AnalyzeResponse {
  id: string;
  overallScore: number;
  components: {
    structuralVastuScore: number;
    directionalEnergyScore: number;
    astroCompatibilityScore?: number;
    environmentalScore: number;
  };
  riskIndex: 'low'|'medium'|'high';
  recommendations: Remedy[];
  explanation: string;
  raw: {
    astro?: unknown;
    floorPlanParse?: unknown;
    geodata?: unknown;
    scoringBreakdown: unknown;
    astroConfidence?: 'high'|'medium'|'low';
  };
}
