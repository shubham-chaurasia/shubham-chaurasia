/** Purpose: User input form for property and optional astro details. */
import React, { useState } from 'react';

interface Props { onSubmit: (payload: any) => Promise<void>; }

export function AnalyzeForm({ onSubmit }: Props): JSX.Element {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    type: 'flat', facing: 'E', kitchenDirection: 'SE', toiletLocation: 'NW', dob: '', timeOfBirth: '', placeOfBirth: ''
  });

  return <form className="card" onSubmit={async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({
      property: {
        type: form.type,
        facing: form.facing,
        kitchenDirection: form.kitchenDirection,
        toilets: [{ location: form.toiletLocation }],
        nearby: { tJunction: false, cemetery: false, highTensionLine: false }
      },
      user: form.dob ? { dob: form.dob, timeOfBirth: form.timeOfBirth || undefined, placeOfBirth: form.placeOfBirth || 'Unknown' } : undefined,
      options: { includeAstro: Boolean(form.dob), includeFloorPlanParse: false }
    });
    setLoading(false);
  }}>
    <h2>Analyze Property</h2>
    <label>Type <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>flat</option><option>plot</option><option>villa</option><option>commercial</option></select></label>
    <label>Facing <select value={form.facing} onChange={(e) => setForm({ ...form, facing: e.target.value })}><option>E</option><option>N</option><option>NE</option><option>S</option><option>W</option></select></label>
    <label>Kitchen Direction <select value={form.kitchenDirection} onChange={(e) => setForm({ ...form, kitchenDirection: e.target.value })}><option>SE</option><option>NE</option><option>S</option></select></label>
    <label>DOB <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} /></label>
    <label>Birth Time <input type="time" value={form.timeOfBirth} onChange={(e) => setForm({ ...form, timeOfBirth: e.target.value })} /></label>
    <label>Birth Place <input value={form.placeOfBirth} onChange={(e) => setForm({ ...form, placeOfBirth: e.target.value })} /></label>
    <button disabled={loading}>{loading ? 'Analyzing...' : 'Run Analysis'}</button>
  </form>;
}
