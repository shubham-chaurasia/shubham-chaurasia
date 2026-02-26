import { computeAstroMetrics } from '../src/services/astro/adapter.js';

describe('computeAstroMetrics', () => {
  it('missing birth time returns low confidence', async () => {
    const result = await computeAstroMetrics({ dob: '1990-04-12', placeOfBirth: 'Delhi' });
    expect(result.confidence).toBe('low');
  });
});
