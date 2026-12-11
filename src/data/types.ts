export type Chapter = "1.1" | "1.2";
export type Region = "finger" | "thumb" | "hand" | "wrist" | "forearm" | "elbow" | "humerus" | "shoulder" | "scapula" | "clavicle" | "ac-joint";
export type Landmark =
  | "pip" | "mcp1" | "mcp2" | "mcp3" | "mcp5-both"
  | "midcarpal" | "scaphoid" | "radial-styloid" | "base-mc3"
  | "mid-forearm" | "mid-elbow" | "lateral-epicondyle"
  | "mid-humerus" | "coracoid-process" | "medial-border-scapula" | "humeral-head"
  | "shoulder-joint" | "axilla" | "mid-scapula" | "superior-angle-scapula"
  | "mid-clavicle" | "inferior-clavicle" | "ac-joint" | "midline-ac-joints" | "midline-clavicles"
  | "one-inch-inferior-coracoid" | "two-inches-inferior-coracoid" | "midline-inferior-clavicles" | "surgical-neck-humerus";

export interface BeamAngle { deg: string; toward: string; }

export interface Position {
  id: string;
  chapter: Chapter;
  section: string;
  page: number;
  referencePages?: number[];
  region: Region;
  name: string;
  positioningTh: string;
  cr: null | {
    textTh: string;
    landmarks: Landmark[];
    angle?: BeamAngle;
    angleOptions?: BeamAngle[];
    targets: { x: number; y: number; r: number }[];
  };
  exposure: null | { kVp: number; mAs: number; sidInch: number | number[]; grid: boolean | null };
  images: { photo: string; photoClean?: string; crDiagram?: string; xray?: string; kind?: "photo" | "diagram" | "xray" | "composite" };
  confusableWith: string[];
  tipTh?: string;
}
