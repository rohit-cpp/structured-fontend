/**
 * Font loading and text rendering utilities
 */

// Enhanced font loading for exact matching across all exports
export const ensureFontsLoaded = async () => {
  const id = "export-fonts";
  if (!document.getElementById(id)) {
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    // Include all font weights and styles for exact matching
    link.href =
      "https://fonts.googleapis.com/css2?" +
      "family=Inter:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&" +
      "family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&" +
      "family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&" +
      "family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700;1,800&" +
      "display=swap";
    document.head.appendChild(link);

    // Wait longer for font loading
    await new Promise((r) => setTimeout(r, 1500));
  }

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
      // Additional wait to ensure fonts are fully rendered
      await new Promise((r) => setTimeout(r, 500));
    } catch (e) {
      console.warn("Font loading timeout:", e);
    }
  }
};

// Weight normalization for consistent font rendering
export const normalizeWeight = (weight) => {
  if (!weight) return 400;
  if (typeof weight === "string") {
    if (weight === "normal") return 400;
    if (weight === "bold") return 700;
    const parsed = parseInt(weight);
    return isNaN(parsed) ? 400 : parsed;
  }
  return weight;
};

// Text alignment consistency helper
export const getConsistentTextAlign = (textAlign) => {
  const alignMap = {
    left: "left",
    center: "center",
    right: "right",
    justify: "justify",
    start: "left",
    end: "right",
  };
  return alignMap[textAlign] || "left";
};
