export type Chapter =
  | "1.1"
  | "1.2"
  | "lower-1.1"
  | "lower-1.2"
  | "jartee-lower-1.1"
  | "jartee-lower-1.2";
export type Region =
  | "finger"
  | "thumb"
  | "hand"
  | "wrist"
  | "forearm"
  | "elbow"
  | "humerus"
  | "shoulder"
  | "scapula"
  | "clavicle"
  | "ac-joint"
  | "toe"
  | "foot"
  | "calcaneus"
  | "ankle"
  | "lower-leg"
  | "knee"
  | "patella"
  | "femur";
export type Landmark =
  | "pip"
  | "mcp1"
  | "mcp2"
  | "mcp3"
  | "mcp5-both"
  | "midcarpal"
  | "scaphoid"
  | "radial-styloid"
  | "base-mc3"
  | "mid-forearm"
  | "mid-elbow"
  | "lateral-epicondyle"
  | "mid-humerus"
  | "coracoid-process"
  | "medial-border-scapula"
  | "humeral-head"
  | "shoulder-joint"
  | "axilla"
  | "mid-scapula"
  | "superior-angle-scapula"
  | "mid-clavicle"
  | "inferior-clavicle"
  | "ac-joint"
  | "midline-ac-joints"
  | "midline-clavicles"
  | "one-inch-inferior-coracoid"
  | "two-inches-inferior-coracoid"
  | "midline-inferior-clavicles"
  | "surgical-neck-humerus"
  | "mtp1"
  | "mtp3"
  | "pip-toe"
  | "base-mt3"
  | "posterior-ankle"
  | "one-inch-inferior-medial-malleolus"
  | "midway-malleoli"
  | "through-malleoli"
  | "mid-lower-leg"
  | "half-inch-below-patella-apex"
  | "one-inch-below-medial-epicondyle"
  | "intercondylar-fossa"
  | "mid-femur"
  | "mtp"
  | "ip-big-pip-2nd"
  | "pip-3-5-toe"
  | "medial-malleolus"
  | "half-inch-above-lateral-malleolus"
  | "one-inch-below-lateral-epicondyle"
  | "patellofemoral-joint"
  | "popliteal-crease";

export interface BeamAngle {
  deg: string;
  toward: string;
}

export type ValueOrRange = number | [number, number];

export interface Exposure {
  kVp: ValueOrRange;
  mAs: ValueOrRange;
  sidInch: number | number[] | null;
  grid: boolean | null;
  gridNoteTh?: string;
}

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
  exposure: Exposure | null;
  images: {
    photo: string;
    photoClean?: string;
    crDiagram?: string;
    referenceDiagram?: string;
    xray?: string;
    kind?: "photo" | "diagram" | "xray" | "composite";
  };
  confusableWith: string[];
  tipTh?: string;
}
