export type Region = "finger" | "thumb" | "hand" | "wrist" | "forearm" | "elbow";
export type Landmark =
  | "pip" | "mcp1" | "mcp2" | "mcp3" | "mcp5-both"
  | "midcarpal" | "scaphoid" | "radial-styloid" | "base-mc3"
  | "mid-forearm" | "mid-elbow" | "lateral-epicondyle";

export interface Position {
  id: string;
  section: string;
  page: number;
  region: Region;
  name: string;
  positioningTh: string;
  cr: null | {
    textTh: string;
    landmarks: Landmark[];
    angle?: { deg: string; toward: "elbow" };
    targets: { x: number; y: number; r: number }[];
  };
  exposure: null | { kVp: number; mAs: number; sidInch: number; grid: boolean };
  images: { photo: string; photoClean?: string; xray?: string };
  confusableWith: string[];
  tipTh?: string;
}
