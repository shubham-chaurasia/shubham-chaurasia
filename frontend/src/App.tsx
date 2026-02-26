/** Purpose: App shell composing input form and report view. */
import React, { useState } from 'react';
import { analyzeProperty } from './api/client';
import { AnalyzeForm } from './pages/AnalyzeForm';
import { Report } from './pages/Report';

export default function App(): JSX.Element {
  const [report, setReport] = useState<any>(null);
  return <main style={{ maxWidth: 900, margin: '0 auto', fontFamily: 'Arial', padding: 24 }}>
    <h1>Vastu+Astro Alignment Checker</h1>
    <AnalyzeForm onSubmit={async (payload) => setReport(await analyzeProperty(payload))} />
    <Report report={report} />
  </main>;
}
