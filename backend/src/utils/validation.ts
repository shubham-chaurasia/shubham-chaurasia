/** Purpose: Request validation schemas using Zod. */
import { z } from 'zod';

export const analyzeSchema = z.object({
  property: z.object({
    type: z.enum(['flat','plot','villa','commercial']),
    address: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    facing: z.enum(['N','NE','E','SE','S','SW','W','NW']).optional(),
    mainEntranceDirection: z.string().optional(),
    kitchenDirection: z.string().optional(),
    masterBedroomDirection: z.string().optional(),
    toilets: z.array(z.object({ location: z.string().min(1) })),
    plotShape: z.enum(['square','rectangular','irregular']).optional(),
    floors: z.object({ floorNumber: z.number(), totalFloors: z.number() }).nullable().optional(),
    nearby: z.object({
      temple: z.boolean().optional(),
      cemetery: z.boolean().optional(),
      highTensionLine: z.boolean().optional(),
      tJunction: z.boolean().optional()
    }).optional()
  }),
  user: z.object({
    name: z.string().optional(),
    dob: z.string().optional(),
    timeOfBirth: z.string().optional(),
    placeOfBirth: z.string().optional()
  }).optional(),
  options: z.object({
    includeAstro: z.boolean().optional(),
    includeFloorPlanParse: z.boolean().optional()
  }).optional(),
  floorPlanImage: z.string().optional()
});

export const astroSchema = z.object({
  name: z.string().optional(),
  dob: z.string(),
  timeOfBirth: z.string().optional(),
  placeOfBirth: z.string().min(1)
});
