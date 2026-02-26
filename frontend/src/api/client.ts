/** Purpose: API client wrappers for backend endpoints. */
export async function analyzeProperty(payload: unknown): Promise<any> {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'}/api/v1/analyze/property`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed analyze request');
  return res.json();
}
