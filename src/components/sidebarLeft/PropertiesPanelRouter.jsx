import React from "react";
import TextPropertiesPanel from "../properties/TextPropertiesPanel";
import ImagePropertiesPanel from "../properties/ImagePropertiesPanel";
import ButtonPropertiesPanel from "../properties/ButtonPropertiesPanel";
import DividerPropertiesPanel from "../properties/DividerPropertiesPanel";
import SocialPropertiesPanel from "../properties/SocialPropertiesPanel";
import ShapePropertiesPanel from "../properties/ShapePropertiesPanel";

/**
 * Properties panel router - renders correct panel based on element type
 */
const PropertiesPanelRouter = ({
  selectedElement,
  updateElement,
  updateElementStyle,
  deleteElement,
  handleImageUpload,
}) => {
  // Guard clause
  if (!selectedElement) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
        <p>Select an element to edit its properties</p>
      </div>
    );
  }

  // Common props for all panels
  const commonProps = {
    element: selectedElement,
    updateElement: updateElement || updateElementStyle,
    updateElementStyle,
    deleteElement,
  };

  // Route to appropriate panel
  switch (selectedElement.type) {
    case "text":
    case "header":
      return (
        <TextPropertiesPanel
          {...commonProps}
          handleImageUpload={handleImageUpload}
        />
      );

    case "image":
      return (
        <ImagePropertiesPanel
          {...commonProps}
          handleImageUpload={handleImageUpload}
        />
      );

    case "button":
      return <ButtonPropertiesPanel {...commonProps} />;

    case "divider":
      return <DividerPropertiesPanel {...commonProps} />;

    case "social":
      return <SocialPropertiesPanel {...commonProps} />;

    case "shape":
      return <ShapePropertiesPanel {...commonProps} />;

    default:
      return (
        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
          <p>Unknown element type: {selectedElement.type}</p>
        </div>
      );
  }
};

export default PropertiesPanelRouter;
