import type { BeamAngle, Exposure, Landmark, ValueOrRange } from "../data/types";

export function gradeLandmark(answer: Landmark, accepted: Landmark[]) {
  return accepted.includes(answer);
}

function matchesValue(actual: number, expected: ValueOrRange) {
  return Array.isArray(expected) ? actual >= expected[0] && actual <= expected[1] : actual === expected;
}

function nearValue(actual: number, expected: ValueOrRange, tol: number) {
  return Array.isArray(expected)
    ? actual >= expected[0] - tol && actual <= expected[1] + tol
    : Math.abs(actual - expected) <= tol;
}

export function gradeExposure(
  actual: { kVp: number; mAs: number; sidInch: number; grid: boolean; angle: string; direction: string },
  expected: Exposure,
  primaryAngle?: BeamAngle,
  alternateAngles: BeamAngle[] = [],
) {
  const angleChoices = primaryAngle ? [primaryAngle, ...alternateAngles] : [{ deg: "0", toward: "none" }];
  const angleCorrect = angleChoices.some(
    (option) => actual.angle === option.deg && actual.direction === option.toward,
  );
  const sidChoices = expected.sidInch === null ? [] : Array.isArray(expected.sidInch) ? expected.sidInch : [expected.sidInch];
  const sidOk = expected.sidInch === null || sidChoices.includes(actual.sidInch);
  const gridOk = expected.grid === null || actual.grid === expected.grid;
  const checks = {
    kVp: matchesValue(actual.kVp, expected.kVp),
    mAs: matchesValue(actual.mAs, expected.mAs),
    SID: sidOk,
    Grid: gridOk,
    Angle: angleCorrect,
  };
  const exact = Object.values(checks).every(Boolean);
  const near =
    !exact &&
    nearValue(actual.kVp, expected.kVp, 2) &&
    checks.mAs &&
    sidOk &&
    gridOk &&
    angleCorrect;
  return { checks, exact, near };
}
