/**
 * Typography configuration constants
 * Comprehensive font families organized by category
 */

export const FONT_FAMILIES = [
  // Sans Serif
  { value: "Poppins, sans-serif", display: "Poppins", category: "Sans Serif" },
  { value: "Roboto, sans-serif", display: "Roboto", category: "Sans Serif" },
  {
    value: "Open Sans, sans-serif",
    display: "Open Sans",
    category: "Sans Serif",
  },
  { value: "Lato, sans-serif", display: "Lato", category: "Sans Serif" },
  {
    value: "Montserrat, sans-serif",
    display: "Montserrat",
    category: "Sans Serif",
  },
  { value: "Inter, sans-serif", display: "Inter", category: "Sans Serif" },
  { value: "Arial, sans-serif", display: "Arial", category: "Sans Serif" },
  {
    value: "Helvetica, sans-serif",
    display: "Helvetica",
    category: "Sans Serif",
  },

  // Serif
  { value: "Merriweather, serif", display: "Merriweather", category: "Serif" },
  {
    value: "Playfair Display, serif",
    display: "Playfair Display",
    category: "Serif",
  },
  { value: "Lora, serif", display: "Lora", category: "Serif" },
  { value: "Georgia, serif", display: "Georgia", category: "Serif" },

  // Monospace
  {
    value: "Fira Code, monospace",
    display: "Fira Code",
    category: "Monospace",
  },
  {
    value: "Roboto Mono, monospace",
    display: "Roboto Mono",
    category: "Monospace",
  },
  {
    value: "Courier New, monospace",
    display: "Courier New",
    category: "Monospace",
  },

  // Display
  { value: "Oswald, sans-serif", display: "Oswald", category: "Display" },
  {
    value: "Bebas Neue, sans-serif",
    display: "Bebas Neue",
    category: "Display",
  },
];

// Re-export FONT_WEIGHTS and TEXT_ALIGNMENTS from propertyPanelConstants for consistency
export { FONT_WEIGHTS, TEXT_ALIGNMENTS } from "./propertyPanelConstants.jsx";

/**
 * Get fonts grouped by category
 */
export const getGroupedFonts = () => {
  return FONT_FAMILIES.reduce((groups, font) => {
    if (!groups[font.category]) groups[font.category] = [];
    groups[font.category].push(font);
    return groups;
  }, {});
};
