/** Purpose: Floor plan parser interface and implementations (stub + yolo placeholder). */
export interface ParsedRoom {
  roomType: string;
  x: number;
  y: number;
  w: number;
  h: number;
  estimatedDirection: string;
  confidence: number;
}

export interface FloorPlanParseResult {
  rooms: ParsedRoom[];
  parseConfidence: number;
  instructions?: string;
}

/** Deterministic stub parser used by tests and local MVP runs. */
export async function stubParser(_imageBase64: string): Promise<FloorPlanParseResult> {
  return {
    rooms: [
      { roomType: 'kitchen', x: 100, y: 50, w: 120, h: 90, estimatedDirection: 'SE', confidence: 0.9 },
      { roomType: 'masterBedroom', x: 20, y: 130, w: 140, h: 100, estimatedDirection: 'SW', confidence: 0.88 }
    ],
    parseConfidence: 0.89
  };
}

/** Placeholder for future YOLO/Roboflow adapter swap-in. */
export async function yoloParser(_imageBase64: string): Promise<FloorPlanParseResult> {
  return { rooms: [], parseConfidence: 0, instructions: 'Model unavailable. Upload floor plan with compass marks.' };
}
