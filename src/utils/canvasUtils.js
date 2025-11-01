/**
 * Canvas calculation utilities
 */

import { DROP_DEFAULTS } from "../constants/canvasConstants";

/**
 * Clamp value between min and max
 */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/**
 * Calculate canvas dimensions from settings and rect
 */
export const getCanvasDimensions = (canvasRect, globalSettings) => {
  const canvasW =
    canvasRect?.width ||
    parseInt((globalSettings.maxWidth || "600").toString(), 10);
  const canvasH =
    canvasRect?.height ||
    parseInt((globalSettings.minHeight || "800").toString(), 10);

  return { canvasW, canvasH };
};

/**
 * Calculate clamped position for element drop
 */
export const calculateClampedPosition = (
  x,
  y,
  canvasRect,
  globalSettings,
  xOffset = DROP_DEFAULTS.xOffset
) => {
  const { canvasW, canvasH } = getCanvasDimensions(canvasRect, globalSettings);

  const rawLeft = x - xOffset;
  const rawTop = y;

  const clampedLeft = clamp(rawLeft, 0, canvasW - DROP_DEFAULTS.defaultWidth);
  const clampedTop = clamp(rawTop, 0, canvasH - DROP_DEFAULTS.defaultHeight);

  return {
    left: `${clampedLeft}px`,
    top: `${clampedTop}px`,
  };
};

/**
 * Parse drop event data
 */
export const parseDropData = (dataTransfer) => {
  return {
    type: dataTransfer.getData("type"),
    sectionDropType: dataTransfer.getData("sectionDropType"),
    simpleSection: dataTransfer.getData("simpleSection"),
  };
};
