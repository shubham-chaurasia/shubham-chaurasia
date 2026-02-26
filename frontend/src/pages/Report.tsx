/** Purpose: Result page components rendering score, breakdown and remedies. */
import React from 'react';

interface Props { report: any; }

export function Report({ report }: Props): JSX.Element {
  if (!report) return <p>No report yet.</p>;
  return <div className="card">
    <h2>Results</h2>
    <div style={{ fontSize: '42px', fontWeight: 700 }}>{report.overallScore}</div>
    <p>Risk: {report.riskIndex}</p>
    <ul>
      <li>Structural: {report.components.structuralVastuScore}</li>
      <li>Directional: {report.components.directionalEnergyScore}</li>
      <li>Astro: {report.components.astroCompatibilityScore}</li>
      <li>Environmental: {report.components.environmentalScore}</li>
    </ul>
    <p>{report.explanation}</p>
    <h3>Remedies</h3>
    <ul>{report.recommendations.map((r: any, idx: number) => <li key={idx}>{r.description} ({r.effectivenessPct}%) <button>Apply</button></li>)}</ul>
    <a href={`${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'}/api/v1/analyze/report/${report.id}/pdf`} target="_blank">Download PDF</a>
  </div>;
}
