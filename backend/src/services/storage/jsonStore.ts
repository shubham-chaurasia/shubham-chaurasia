/** Purpose: Lightweight JSON file datastore for analysis records and soft delete behavior. */
import fs from 'node:fs';
import path from 'node:path';

const dbPath = path.join(process.cwd(), 'backend', 'data.json');

interface RecordItem {
  id: string;
  deleted: boolean;
  payload: unknown;
}

function read(): RecordItem[] {
  if (!fs.existsSync(dbPath)) return [];
  return JSON.parse(fs.readFileSync(dbPath, 'utf-8')) as RecordItem[];
}

function write(data: RecordItem[]): void {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

export function saveReport(id: string, payload: unknown): void {
  const data = read();
  data.push({ id, deleted: false, payload });
  write(data);
}

export function getReport(id: string): unknown | null {
  const item = read().find((r) => r.id === id && !r.deleted);
  return item?.payload ?? null;
}

export function deleteReport(id: string): boolean {
  const data = read();
  const idx = data.findIndex((r) => r.id === id);
  if (idx === -1) return false;
  data[idx].deleted = true;
  write(data);
  return true;
}
