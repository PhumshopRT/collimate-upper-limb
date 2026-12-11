import type { BeamAngle, Landmark } from "../data/types";
export function gradeLandmark(answer: Landmark, accepted: Landmark[]) { return accepted.includes(answer); }
export function gradeExposure(actual: { kVp:number; mAs:number; sidInch:number; grid:boolean; angle:string; direction:string }, expected: { kVp:number; mAs:number; sidInch:number | number[]; grid:boolean | null }, primaryAngle?:BeamAngle, alternateAngles:BeamAngle[] = []) {
  const angleChoices = primaryAngle ? [primaryAngle, ...alternateAngles] : [{deg:"0",toward:"none"}];
  const angleCorrect=angleChoices.some(option=>actual.angle===option.deg&&actual.direction===option.toward);
  const sidChoices=Array.isArray(expected.sidInch)?expected.sidInch:[expected.sidInch];
  const checks={ kVp:actual.kVp===expected.kVp, mAs:actual.mAs===expected.mAs, SID:sidChoices.includes(actual.sidInch), Grid:expected.grid===null||actual.grid===expected.grid, Angle:angleCorrect };
  const exact=Object.values(checks).every(Boolean);
  const near=!exact && Math.abs(actual.kVp-expected.kVp)<=2 && actual.mAs===expected.mAs && sidChoices.includes(actual.sidInch) && (expected.grid===null||actual.grid===expected.grid) && angleCorrect;
  return {checks, exact, near};
}
