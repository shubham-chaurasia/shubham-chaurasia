/** Purpose: Types for astrology metrics output. */
export interface AstroMetrics {
  lagna: string;
  moonSign: string;
  fourthHouseStrength: number;
  marsAfflictsFourth: boolean;
  supportiveDasha: boolean;
  confidence: 'high'|'medium'|'low';
  notes?: string;
}
