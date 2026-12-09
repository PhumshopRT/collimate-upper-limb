export type Grade = "again" | "hard" | "good";
export interface ProgressRecord { box: number; due: string; seen: number; correct: number; wrong: number; last?: Grade }
export type ProgressMap = Record<string, ProgressRecord>;
const KEY = "collimate-progress-v1";
const DAY = 86_400_000;
const intervals = [0, 0, 0, 1, 3, 7, 14];

export function readProgress(): ProgressMap {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
export function writeGrade(id: string, grade: Grade): ProgressMap {
  const p = readProgress(); const old = p[id] || { box: 1, due: new Date().toISOString(), seen: 0, correct: 0, wrong: 0 };
  const box = grade === "again" ? 1 : grade === "hard" ? old.box : Math.min(5, old.box + 1);
  p[id] = { box, due: new Date(Date.now() + intervals[box] * DAY).toISOString(), seen: old.seen + 1, correct: old.correct + (grade === "good" ? 1 : 0), wrong: old.wrong + (grade === "again" ? 1 : 0), last: grade };
  localStorage.setItem(KEY, JSON.stringify(p)); return p;
}
export function exportProgress() { return JSON.stringify({ app: "Collimate", version: 1, exportedAt: new Date().toISOString(), progress: readProgress() }, null, 2); }
export function importProgress(text: string) {
  const parsed = JSON.parse(text); const p = parsed.progress ?? parsed;
  if (!p || typeof p !== "object" || Array.isArray(p)) throw new Error("ไฟล์สำรองไม่ถูกต้อง");
  localStorage.setItem(KEY, JSON.stringify(p)); return p as ProgressMap;
}
export function clearProgress() { localStorage.removeItem(KEY); }
export function dueCount() { const p = readProgress(); return Object.values(p).filter(x => Date.parse(x.due) <= Date.now()).length; }
export function boxAverage(region: string, positions: { id:string; region:string }[]) {
  const p=readProgress(); const ids=positions.filter(x=>x.region===region).flatMap(x=>["A","B","C"].map(m=>p[`${x.id}:${m}`]?.box ?? 1));
  return ids.reduce((a,b)=>a+b,0)/Math.max(ids.length,1);
}
