/** Purpose: Express application bootstrap and route registration. */
import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { analyzeRouter } from './routes/analyze.js';
import { astroRouter } from './routes/astro.js';
import { floorPlanRouter } from './routes/floorplan.js';
import { remediesRouter } from './routes/remedies.js';

dotenv.config();

export const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/v1/analyze', analyzeRouter);
app.use('/api/v1/astro', astroRouter);
app.use('/api/v1/parse', floorPlanRouter);
app.use('/api/v1', remediesRouter);

const port = Number(process.env.PORT ?? 8080);
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`backend listening on ${port}`);
  });
}
