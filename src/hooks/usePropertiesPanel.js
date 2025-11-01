/**
 * Custom hook for properties panel selection logic
 */
export const usePropertiesPanel = (selectedElement) => {
  if (!selectedElement) {
    return null;
  }

  // Determine which panel to show based on element type
  const getPanelType = () => {
    const type = selectedElement.type;

    if (type === "text" || type === "header") {
      return "text";
    }

    return type; // image, button, divider, social, shape
  };

  return {
    panelType: getPanelType(),
    element: selectedElement,
  };
};

export default usePropertiesPanel;
