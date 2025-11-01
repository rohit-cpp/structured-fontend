import { Square, Circle } from "lucide-react";

/**
 * Shape properties configuration constants
 */

export const SHAPE_TYPES = [
  { value: "rectangle", label: "Rectangle", icon: Square },
  { value: "circle", label: "Circle", icon: Circle },
];

export const FILL_TYPES = [
  { value: "solid", label: "Solid Color" },
  { value: "linear", label: "Linear Gradient" },
  { value: "radial", label: "Radial Gradient" },
  { value: "none", label: "No Fill" },
];

export const BORDER_STYLES = [
  { value: "solid", label: "Solid" },
  { value: "dashed", label: "Dashed" },
  { value: "dotted", label: "Dotted" },
  { value: "double", label: "Double" },
];

export const DEFAULT_SHAPE_STYLES = {
  width: "200px",
  height: "200px",
  backgroundColor: "#3b82f6",
  borderWidth: "0px",
  borderStyle: "solid",
  borderColor: "#000000",
  opacity: "1",
  shapeType: "rectangle",
};

export const DEFAULT_GRADIENT = {
  startColor: "#3b82f6",
  endColor: "#1e40af",
  direction: "0deg",
};

export const SHAPE_TABS = [
  { value: "shape", label: "Shape" },
  { value: "style", label: "Style" },
  { value: "effects", label: "Effects" },
  { value: "layout", label: "Layout" },
];
