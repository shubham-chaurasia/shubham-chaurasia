/** Purpose: Analyze endpoint orchestrating GIS, floorplan, astro and scoring engine. */
import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import rateLimit from 'express-rate-limit';
import { analyzeSchema } from '../utils/validation.js';
import { computeAstroMetrics } from '../services/astro/adapter.js';
import { getGeoData } from '../services/gis/adapter.js';
import { stubParser } from '../services/floorplan/parser.js';
import { computeReport } from '../services/scoring.js';
import { saveReport, getReport, deleteReport } from '../services/storage/jsonStore.js';
import { apiKeyGuard } from '../middleware/auth.js';
import PDFDocument from 'pdfkit';

export const analyzeRouter = Router();

const limiter = rateLimit({ windowMs: 60_000, max: 30 });

analyzeRouter.post('/property', limiter, apiKeyGuard, async (req, res) => {
  const parsed = analyzeSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'invalid_request', details: parsed.error.flatten() });
    return;
  }

  const { property, user, options, floorPlanImage } = parsed.data;
  const geodata = await getGeoData(property);

  let astro;
  if (options?.includeAstro && user?.dob && user.placeOfBirth) {
    astro = await computeAstroMetrics({ dob: user.dob, timeOfBirth: user.timeOfBirth, placeOfBirth: user.placeOfBirth });
  }

  let floorPlanParse;
  if (options?.includeFloorPlanParse && floorPlanImage) {
    floorPlanParse = await stubParser(floorPlanImage);
  }

  const report = computeReport({ property, user, geodata, astro, floorPlanParse });
  const id = uuidv4();
  const response = { id, ...report };
  saveReport(id, response);
  res.json(response);
});

analyzeRouter.get('/report/:id/pdf', (req, res) => {
  const report = getReport(req.params.id) as any;
  if (!report) return res.status(404).json({ error: 'not_found' });

  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  doc.pipe(res);
  doc.fontSize(20).text('Vastu + Astro Report');
  doc.moveDown().fontSize(12).text(`Overall Score: ${report.overallScore}`);
  doc.text(`Risk Index: ${report.riskIndex}`);
  doc.text(`Explanation: ${report.explanation}`);
  doc.end();
});

analyzeRouter.delete('/report/:id', (req, res) => {
  const ok = deleteReport(req.params.id);
  res.json({ deleted: ok });
});
