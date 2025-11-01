/**
 * Style and CSS utilities
 */

// Border styles helper
export const getBorderStyles = (styles) => {
  if (styles.borderWidth && styles.borderColor) {
    const style = styles.borderStyle || "solid";
    return `${styles.borderWidth} ${style} ${styles.borderColor}`;
  }
  return styles.border || "none";
};

// Helper to build spacing from individual properties
export const buildSpacing = (styles, property) => {
  const top = styles[`${property}Top`] || "0px";
  const right = styles[`${property}Right`] || "0px";
  const bottom = styles[`${property}Bottom`] || "0px";
  const left = styles[`${property}Left`] || "0px";

  if (top === right && right === bottom && bottom === left) {
    return top;
  }
  return `${top} ${right} ${bottom} ${left}`;
};

// Build per-corner radius string if any corner is set; else return styles.borderRadius or fallback
export const composeCornerRadius = (styles, fallback = "0px") => {
  const tl = styles?.borderTopLeftRadius;
  const tr = styles?.borderTopRightRadius;
  const br = styles?.borderBottomRightRadius;
  const bl = styles?.borderBottomLeftRadius;

  const anyCorner = tl || tr || br || bl;
  if (anyCorner) {
    return `${tl || "0px"} ${tr || "0px"} ${br || "0px"} ${bl || "0px"}`;
  }
  return styles?.borderRadius || fallback;
};
