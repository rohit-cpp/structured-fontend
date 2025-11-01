/**
 * Export and transformation utilities
 */

// Enhanced stripLayoutTransforms for better text consistency
export const stripLayoutTransforms = (node, preserveImageRotation = false) => {
  if (node && node.style) {
    if (!preserveImageRotation) {
      node.style.transform = "none";
      node.style.transformOrigin = "top left";
    }
    node.style.rotate = "";
    node.style.scale = "";
    node.style.translate = "";
    node.style.webkitTransform = preserveImageRotation
      ? node.style.transform
      : "none";
    node.style.msTransform = preserveImageRotation
      ? node.style.transform
      : "none";

    // Ensure consistent text rendering
    node.style.textRendering = "geometricPrecision";
    node.style.webkitFontSmoothing = "antialiased";
    node.style.mozOsxFontSmoothing = "grayscale";

    // Remove any inherited positioning quirks
    if (
      node.tagName === "DIV" ||
      node.tagName === "H1" ||
      node.tagName === "H2" ||
      node.tagName === "H3" ||
      node.tagName === "P"
    ) {
      node.style.lineHeight = node.style.lineHeight || "normal";
      node.style.verticalAlign = "baseline";
    }
  }
};

// Browser check helper
export const isBrowser = () =>
  typeof window !== "undefined" && typeof document !== "undefined";
