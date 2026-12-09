import type { Landmark } from "../data/types";
export function gradeLandmark(answer: Landmark, accepted: Landmark[]) { return accepted.includes(answer); }
export function gradeExposure(actual: { kVp:number; mAs:number; sidInch:number; grid:boolean; angle:string; direction:string }, expected: { kVp:number; mAs:number; sidInch:number; grid:boolean }, crAngle?:{deg:string;toward:string}) {
  const angle=crAngle?.deg ?? "0"; const direction=crAngle?.toward ?? "none";
  const checks={ kVp:actual.kVp===expected.kVp, mAs:actual.mAs===expected.mAs, SID:actual.sidInch===expected.sidInch, Grid:actual.grid===expected.grid, Angle:actual.angle===angle && actual.direction===direction };
  const exact=Object.values(checks).every(Boolean);
  const near=!exact && Math.abs(actual.kVp-expected.kVp)<=2 && actual.mAs===expected.mAs && actual.sidInch===expected.sidInch && actual.grid===expected.grid && actual.angle===angle && actual.direction===direction;
  return {checks, exact, near};
}
