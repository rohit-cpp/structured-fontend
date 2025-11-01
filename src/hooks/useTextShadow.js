import { useCallback } from "react";

/**
 * Custom hook for text shadow management
 */
export const useTextShadow = (element, updateElement) => {
  const hasShadow =
    element.styles?.textShadow && element.styles.textShadow !== "none";

  const toggleShadow = useCallback(() => {
    const styles = element.styles || {};

    if (hasShadow) {
      updateElement(element.id, {
        styles: { ...styles, textShadow: "none" },
      });
    } else {
      const x = styles.shadowOffsetX || "2px";
      const y = styles.shadowOffsetY || "2px";
      const blur = styles.shadowBlurRadius || "4px";
      const color = styles.shadowColor || "#000000";

      updateElement(element.id, {
        styles: {
          ...styles,
          textShadow: `${x} ${y} ${blur} ${color}`,
        },
      });
    }
  }, [element, updateElement, hasShadow]);

  const updateShadowProperty = useCallback(
    (property, value) => {
      const styles = { ...element.styles };
      styles[property] = `${value}px`;

      // Rebuild shadow
      if (hasShadow) {
        const x =
          property === "shadowOffsetX" ? `${value}px` : styles.shadowOffsetX;
        const y =
          property === "shadowOffsetY" ? `${value}px` : styles.shadowOffsetY;
        const blur =
          property === "shadowBlurRadius"
            ? `${value}px`
            : styles.shadowBlurRadius;
        const color = styles.shadowColor;

        styles.textShadow = `${x} ${y} ${blur} ${color}`;
      }

      updateElement(element.id, { styles });
    },
    [element, updateElement, hasShadow]
  );

  return {
    hasShadow,
    toggleShadow,
    updateShadowProperty,
  };
};

export default useTextShadow;
