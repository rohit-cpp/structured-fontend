import React from "react";

/**
 * Constants for property panels
 */

export const SPACING_SIDES = ["Top", "Right", "Bottom", "Left"];

export const TEXT_ALIGNMENTS = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
  { value: "justify", label: "Justify" },
];

export const FONT_WEIGHTS = [
  { value: "300", label: "Light" },
  { value: "400", label: "Normal" },
  { value: "500", label: "Medium" },
  { value: "600", label: "Semi Bold" },
  { value: "700", label: "Bold" },
  { value: "800", label: "Extra Bold" },
];

export const BORDER_STYLES = [
  {
    value: "solid",
    label: "Solid",
    preview: <div className="w-8 h-0.5 bg-gray-600"></div>,
  },
  {
    value: "dotted",
    label: "Dotted",
    preview: (
      <div className="w-8 h-0.5 bg-gray-600 border-dotted border-t-2 border-gray-600"></div>
    ),
  },
  {
    value: "dashed",
    label: "Dashed",
    preview: (
      <div className="w-8 h-0.5 bg-gray-600 border-dashed border-t-2 border-gray-600"></div>
    ),
  },
  {
    value: "double",
    label: "Double",
    preview: (
      <div className="w-8 h-1 border-double border-t-4 border-gray-600"></div>
    ),
  },
];

export const DEFAULT_BUTTON_STYLES = {
  fontSize: "14px",
  color: "#ffffff",
  backgroundColor: "#007bff",
  borderRadius: "4px",
  textAlign: "center",
  width: "120px",
  height: "40px",
  paddingTop: "12px",
  paddingRight: "24px",
  paddingBottom: "12px",
  paddingLeft: "24px",
  marginTop: "0px",
  marginRight: "0px",
  marginBottom: "0px",
  marginLeft: "0px",
};

export const DEFAULT_DIVIDER_STYLES = {
  height: "2px",
  backgroundColor: "#d1d5db",
  borderBottomWidth: "2px",
  borderBottomStyle: "solid",
  textAlign: "center",
  marginTop: "0px",
  marginRight: "0px",
  marginBottom: "0px",
  marginLeft: "0px",
};
