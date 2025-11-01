/**
 * Style conversion utilities for email export
 */

/**
 * Convert camelCase to kebab-case for CSS properties
 */
export const camelToKebab = (str) => {
  return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, "$1-$2").toLowerCase();
};

/**
 * Convert JavaScript style object to inline CSS string
 */
export const getInlineStyles = (styles) => {
  if (!styles || typeof styles !== "object") return "";

  return Object.entries(styles)
    .filter(([_, value]) => value != null) // Remove null/undefined values
    .map(([key, value]) => {
      const cssKey = camelToKebab(key);
      return `${cssKey}: ${value};`;
    })
    .join(" ");
};

/**
 * Merge multiple style objects and convert to inline CSS
 */
export const mergeAndConvertStyles = (...styleObjects) => {
  const merged = Object.assign({}, ...styleObjects);
  return getInlineStyles(merged);
};

/**
 * Add email-safe defaults to styles
 */
export const addEmailSafeStyles = (styles) => {
  return {
    ...styles,
    // Ensure proper rendering in email clients
    boxSizing: styles.boxSizing || "border-box",
    WebkitBoxSizing: styles.boxSizing || "border-box",
    MozBoxSizing: styles.boxSizing || "border-box",
  };
};
