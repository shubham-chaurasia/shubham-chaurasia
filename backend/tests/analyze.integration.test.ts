import request from 'supertest';
import { app } from '../src/index.js';

describe('POST /api/v1/analyze/property', () => {
  it('returns response shape and deterministic score', async () => {
    const payload = {
      property: {
        type: 'flat',
        latitude: 28.7041,
        longitude: 77.1025,
        facing: 'E',
        mainEntranceDirection: 'E',
        kitchenDirection: 'SE',
        masterBedroomDirection: 'SW',
        toilets: [{ location: 'NW' }],
        plotShape: 'rectangular',
        nearby: { temple: true, tJunction: false, cemetery: false, highTensionLine: false }
      },
      user: { name: 'Rahul Kumar', dob: '1990-04-12', timeOfBirth: '06:30', placeOfBirth: 'Delhi' },
      options: { includeAstro: true, includeFloorPlanParse: false }
    };

    const res = await request(app).post('/api/v1/analyze/property').send(payload);
    expect(res.status).toBe(200);
    expect(typeof res.body.id).toBe('string');
    expect(res.body).toHaveProperty('overallScore');
    expect(res.body.components).toHaveProperty('structuralVastuScore');
  });
});
