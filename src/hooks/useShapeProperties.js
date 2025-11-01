import { useState, useCallback } from "react";

/**
 * Custom hook for shape properties management
 */
export const useShapeProperties = (element, updateElementStyle) => {
  const [activeTab, setActiveTab] = useState("shape");

  const handleStyleChange = useCallback(
    (property, value) => {
      updateElementStyle(element.id, { [property]: value });
    },
    [element.id, updateElementStyle]
  );

  const handleMultipleStyleChanges = useCallback(
    (updates) => {
      updateElementStyle(element.id, updates);
    },
    [element.id, updateElementStyle]
  );

  const handleShadowChange = useCallback(
    (property, value) => {
      const styles = element.styles || {};
      const shadow = `${styles.shadowOffsetX || "0px"} ${
        styles.shadowOffsetY || "0px"
      } ${styles.shadowBlurRadius || "0px"} ${styles.shadowColor || "#000000"}`;

      handleMultipleStyleChanges({
        [property]: `${value}px`,
        boxShadow: shadow.replace(
          property === "shadowOffsetX"
            ? /^\S+/
            : property === "shadowOffsetY"
            ? /\s(\S+)/
            : property === "shadowBlurRadius"
            ? /\s\S+\s(\S+)/
            : /$/,
          value
        ),
      });
    },
    [element.styles, handleMultipleStyleChanges]
  );

  const handleRotationChange = useCallback(
    (value) => {
      const rotation = `${value}deg`;
      handleMultipleStyleChanges({
        rotation: rotation,
        transform: `rotate(${rotation})`,
      });
    },
    [handleMultipleStyleChanges]
  );

  return {
    activeTab,
    setActiveTab,
    handleStyleChange,
    handleMultipleStyleChanges,
    handleShadowChange,
    handleRotationChange,
  };
};

export default useShapeProperties;
