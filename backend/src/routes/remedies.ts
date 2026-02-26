/** Purpose: Remedies lookup endpoint sorted by cost/effectiveness. */
import { Router } from 'express';
import { getRemedies } from '../services/remedies.js';

export const remediesRouter = Router();

remediesRouter.get('/remedies', (req, res) => {
  const issueCode = String(req.query.issue ?? '');
  res.json({ issueCode, remedies: getRemedies(issueCode) });
});
