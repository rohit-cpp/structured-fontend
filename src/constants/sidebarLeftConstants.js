import { ELEMENT_TYPES as BASE_ELEMENT_TYPES } from "./elementTypes";

/**
 * Sidebar left configuration constants
 * Re-export ELEMENT_TYPES from elementTypes for consistency
 */
export const ELEMENT_TYPES = BASE_ELEMENT_TYPES.map(({ type, icon, label }) => ({
  type,
  icon,
  label,
}));

export const ELEMENT_CATEGORIES = {
  TEXT: ["text", "header"],
  INTERACTIVE: ["button", "social"],
  VISUAL: ["image", "shape"],
  LAYOUT: ["divider"],
};
