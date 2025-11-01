/**
 * Image shape utilities (already exists in shapeHelpers.js)
 * Re-export for convenience
 */

export {
  getShapeBorderRadius,
  getShapeClipPath,
  isPolygonShape,
} from "./shapeHelpers";

/**
 * Check if corner radius should be disabled for shape
 */
export const isCornerRadiusDisabled = (shapeType) => {
  const type = (shapeType || "rectangle").toLowerCase();
  return ["circle", "oval", "trapezoid", "star"].includes(type);
};

/**
 * Get corner radius display value
 */
export const getCornerRadiusValue = (styles, shapeType) => {
  if (isCornerRadiusDisabled(shapeType)) return 0;
  return parseInt(styles?.borderRadius) || 0;
};

/**
 * Get corner radius disabled message
 */
export const getCornerRadiusMessage = (shapeType) => {
  const type = (shapeType || "rectangle").toLowerCase();

  if (type === "circle" || type === "oval") {
    return "Corner radius is automatically set to 50% for circular shapes";
  }

  if (type === "trapezoid" || type === "star") {
    return "Corner radius doesn't apply to polygon shapes (trapezoid, star)";
  }

  return "";
};
