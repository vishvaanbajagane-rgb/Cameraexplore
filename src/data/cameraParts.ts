export interface CameraPartInfo {
  id: string;
  label: string;
  description: string;
  /** progress (0-1) at which this part's label becomes active */
  revealAt: number;
}

/** The five components called out during the disassembly sequence. */
export const CAMERA_PART_INFO: CameraPartInfo[] = [
  {
    id: "lens",
    label: "LENS",
    description: "Controls the way light enters the camera.",
    revealAt: 0.08,
  },
  {
    id: "shutter",
    label: "SHUTTER",
    description: "Controls the duration of exposure.",
    revealAt: 0.3,
  },
  {
    id: "viewfinder",
    label: "VIEWFINDER",
    description: "Your window into the moment.",
    revealAt: 0.48,
  },
  {
    id: "sensor",
    label: "SENSOR",
    description: "The heart that transforms light into an image.",
    revealAt: 0.66,
  },
  {
    id: "processor",
    label: "PROCESSOR",
    description: "Transforms captured information into the final image.",
    revealAt: 0.84,
  },
];

export const SENSOR_SPECS = [
  { label: "Resolution", value: "24.2", unit: "MP" },
  { label: "Dynamic Range", value: "14", unit: "stops" },
  { label: "Autofocus", value: "0.02", unit: "sec" },
  { label: "ISO Range", value: "100–51200", unit: "" },
  { label: "Video", value: "4K", unit: "60p" },
  { label: "Stabilization", value: "5-axis", unit: "" },
];
