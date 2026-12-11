import type { Region } from "./types";

export interface RegionInfo { id: Region; label: string; first: number; last: number; }
export const regions: RegionInfo[] = [
  { id: "finger", label: "Finger", first: 1, last: 3 },
  { id: "thumb", label: "Thumb", first: 4, last: 7 },
  { id: "hand", label: "Hand", first: 8, last: 14 },
  { id: "wrist", label: "Wrist", first: 15, last: 21 },
  { id: "forearm", label: "Forearm", first: 22, last: 24 },
  { id: "elbow", label: "Elbow", first: 25, last: 30 },
  { id: "humerus", label: "Humerus", first: 31, last: 33 },
  { id: "shoulder", label: "Shoulder", first: 34, last: 46 },
  { id: "scapula", label: "Scapula", first: 47, last: 49 },
  { id: "clavicle", label: "Clavicle", first: 50, last: 52 },
  { id: "ac-joint", label: "AC Joint", first: 53, last: 54 },
];
