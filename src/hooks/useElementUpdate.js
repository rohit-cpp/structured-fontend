import { useCallback } from "react";

/**
 * Custom hook for element updates with style handling
 */
export const useElementUpdate = (element, updateElement) => {
  // Update style property
  const updateStyle = useCallback(
    (key, value) => {
      updateElement(element.id, {
        styles: {
          ...element.styles,
          [key]: value,
        },
      });
    },
    [element.id, element.styles, updateElement]
  );

  // Update multiple styles at once
  const updateStyles = useCallback(
    (styleUpdates) => {
      updateElement(element.id, {
        styles: {
          ...element.styles,
          ...styleUpdates,
        },
      });
    },
    [element.id, element.styles, updateElement]
  );

  // Update non-style property
  const updateProperty = useCallback(
    (key, value) => {
      updateElement(element.id, {
        [key]: value,
      });
    },
    [element.id, updateElement]
  );

  // Update multiple properties at once
  const updateProperties = useCallback(
    (updates) => {
      updateElement(element.id, updates);
    },
    [element.id, updateElement]
  );

  return {
    updateStyle,
    updateStyles,
    updateProperty,
    updateProperties,
  };
};

export default useElementUpdate;
