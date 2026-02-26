/** Purpose: Floor plan parsing endpoint using base64 payload stub pipeline. */
import { Router } from 'express';
import { stubParser } from '../services/floorplan/parser.js';

export const floorPlanRouter = Router();

floorPlanRouter.post('/floorplan', async (req, res) => {
  const image = req.body?.imageBase64 as string | undefined;
  if (!image) return res.status(400).json({ error: 'imageBase64_required' });
  const result = await stubParser(image);
  res.json(result);
});
