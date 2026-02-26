import { computeReport } from '../src/services/scoring.js';

describe('computeReport', () => {
  it('ideal property scores > 85', () => {
    const report = computeReport({
      property: {
        type: 'flat',
        facing: 'E',
        kitchenDirection: 'SE',
        toilets: [{ location: 'NW' }],
        plotShape: 'square',
        nearby: {}
      },
      astro: {
        lagna: 'Aries', moonSign: 'Gemini', fourthHouseStrength: 80,
        marsAfflictsFourth: false, supportiveDasha: true, confidence: 'high'
      },
      geodata: { elevation: 10, floodRisk: 'low', amenitiesScore: 85 }
    });
    expect(report.overallScore).toBeGreaterThan(85);
  });

  it('WC in NE applies structural penalty', () => {
    const report = computeReport({
      property: { type: 'flat', toilets: [{ location: 'NE' }], kitchenDirection: 'SE', nearby: {}, plotShape: 'rectangular' },
      geodata: { elevation: 10, floodRisk: 'low', amenitiesScore: 70 }
    });
    expect(report.components.structuralVastuScore).toBeLessThan(90);
  });

  it('T-junction + cemetery heavily penalize directional', () => {
    const report = computeReport({
      property: { type: 'plot', facing: 'S', toilets: [{ location: 'W' }], nearby: { tJunction: true, cemetery: true } },
      geodata: { elevation: 10, floodRisk: 'low', amenitiesScore: 70 }
    });
    expect(report.components.directionalEnergyScore).toBeLessThanOrEqual(30);
  });

  it('Mars affliction reduces astro score', () => {
    const report = computeReport({
      property: { type: 'villa', toilets: [{ location: 'N' }], nearby: {} },
      astro: { lagna: 'Leo', moonSign: 'Cancer', fourthHouseStrength: 70, marsAfflictsFourth: true, supportiveDasha: false, confidence: 'high' },
      geodata: { elevation: 10, floodRisk: 'low', amenitiesScore: 70 }
    });
    expect(report.components.astroCompatibilityScore).toBe(50);
  });

  it('low astro score adds time-based purchase suggestion', () => {
    const report = computeReport({
      property: { type: 'commercial', toilets: [{ location: 'N' }], nearby: {} },
      astro: { lagna: 'Leo', moonSign: 'Cancer', fourthHouseStrength: 40, marsAfflictsFourth: true, supportiveDasha: false, confidence: 'low' },
      geodata: { elevation: 10, floodRisk: 'low', amenitiesScore: 70 }
    });
    expect(report.recommendations.some((r) => r.description.includes('favorable months'))).toBe(true);
  });
});
