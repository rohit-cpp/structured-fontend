/**
 * Style parsing and conversion utilities
 */

/**
 * Parse pixel value from string
 */
export const parsePixelValue = (value, defaultValue = 0) => {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = parseInt(value);
    return isNaN(parsed) ? defaultValue : parsed;
  }
  return defaultValue;
};

/**
 * Format value to px string
 */
export const toPx = (value) => {
  if (!value) return "0px";
  if (typeof value === "string" && value.endsWith("px")) return value;
  return `${value}px`;
};

/**
 * Get style value with fallback
 */
export const getStyleValue = (styles, key, defaultValue) => {
  return styles?.[key] || defaultValue;
};

/**
 * Merge style updates safely
 */
export const mergeStyles = (currentStyles, updates) => {
  return {
    ...currentStyles,
    ...updates,
  };
};
