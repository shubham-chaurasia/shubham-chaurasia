/** Purpose: Astrology endpoint returning natal property-focused metrics. */
import { Router } from 'express';
import { astroSchema } from '../utils/validation.js';
import { computeAstroMetrics } from '../services/astro/adapter.js';

export const astroRouter = Router();

astroRouter.post('/chart', async (req, res) => {
  const parsed = astroSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'invalid_request', details: parsed.error.flatten() });

  const result = await computeAstroMetrics(parsed.data);
  res.json({
    ...result,
    dasha: result.supportiveDasha ? 'supportive' : 'neutral',
    propertyFlags: { fourthHouseFocus: true }
  });
});
