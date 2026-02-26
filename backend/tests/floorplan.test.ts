import { stubParser } from '../src/services/floorplan/parser.js';

describe('stubParser', () => {
  it('returns deterministic room directions', async () => {
    const result = await stubParser('abc');
    expect(result.rooms[0].estimatedDirection).toBe('SE');
    expect(result.parseConfidence).toBe(0.89);
  });
});
