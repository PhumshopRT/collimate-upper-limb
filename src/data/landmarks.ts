import type { Landmark } from "./types";

export const landmarkLabels: Record<Landmark, string> = {
  pip: "PIP joint",
  mcp1: "1st MCP joint",
  mcp2: "2nd MCP joint",
  mcp3: "3rd MCP joint",
  "mcp5-both": "กึ่งกลางระหว่าง 5th MCP ทั้งสองข้าง",
  midcarpal: "Midcarpal area",
  scaphoid: "Scaphoid",
  "radial-styloid": "Radial styloid process",
  "base-mc3": "Base of 3rd metacarpal",
  "mid-forearm": "Mid-forearm",
  "mid-elbow": "Mid-elbow joint",
  "lateral-epicondyle": "Lateral epicondyle",
};
