/**
 * Image shape configuration constants
 */

export const IMAGE_SHAPES = [
  { value: "rectangle", label: "Rectangle" },
  { value: "rounded-rectangle", label: "Rounded Rectangle" },
  { value: "circle", label: "Circle" },
  { value: "oval", label: "Oval" },
  { value: "trapezoid", label: "Trapezoid" },
  { value: "star", label: "Star" },
];

export const OBJECT_FIT_OPTIONS = [
  { value: "contain", label: "Contain - Fit within bounds" },
  { value: "cover", label: "Cover - Fill container" },
  { value: "fill", label: "Fill - Stretch to fit" },
  { value: "none", label: "None - Original size" },
];

export const BORDER_STYLES = [
  { value: "none", label: "None" },
  { value: "solid", label: "Solid" },
  { value: "dashed", label: "Dashed" },
  { value: "dotted", label: "Dotted" },
  { value: "double", label: "Double" },
];

export const DEFAULT_IMAGE_DIMENSIONS = {
  width: 300,
  height: 200,
};

export const DEFAULT_SHADOW = "2px 2px 8px rgba(0,0,0,0.3)";
