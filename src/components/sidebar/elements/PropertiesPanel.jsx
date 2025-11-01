import React from "react";
import { Badge } from "../../ui/badge";
import { Layers } from "lucide-react";

// Import all property panels
import {
  ButtonPropertiesPanel,
  DividerPropertiesPanel,
} from "../../properties";
import TextPropertiesPanel from "../../properties/TextPropertiesPanel";
import ImagePropertiesPanel from "../../properties/ImagePropertiesPanel";
import SocialPropertiesPanel from "../../properties/SocialPropertiesPanel";
import ShapePropertiesPanel from "../../properties/ShapePropertiesPanel";

/**
 * Router component for rendering correct property panel
 */
const PropertiesPanel = React.forwardRef(
  (
    {
      selectedElement,
      updateElement,
      updateElementStyle,
      deleteElement,
      handleImageUpload,
    },
    ref
  ) => {
    if (!selectedElement) return null;

    return (
      <>
        <div className="mx-4">
          <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </div>
        <div className="px-4 pb-6" ref={ref}>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-lg text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text">
              Properties
            </h3>
            <Badge
              variant="outline"
              className="text-xs bg-purple-50 text-purple-700 border-purple-200"
            >
              {selectedElement.type}
            </Badge>
          </div>

          <div
            className="w-full max-w-full overflow-hidden bg-gradient-to-br from-purple-50/50 to-indigo-50/50 rounded-lg p-4 border border-purple-200/50"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedElement.type === "shape" && (
              <ShapePropertiesPanel
                element={selectedElement}
                updateElement={updateElement}
                updateElementStyle={updateElementStyle}
                deleteElement={deleteElement}
              />
            )}

            {(selectedElement.type === "text" ||
              selectedElement.type === "header") && (
              <TextPropertiesPanel
                element={selectedElement}
                updateElement={updateElement}
                updateElementStyle={updateElementStyle}
                deleteElement={deleteElement}
                handleImageUpload={handleImageUpload}
              />
            )}

            {selectedElement.type === "image" && (
              <ImagePropertiesPanel
                element={selectedElement}
                updateElement={updateElement}
                updateElementStyle={updateElementStyle}
                deleteElement={deleteElement}
                handleImageUpload={handleImageUpload}
              />
            )}

            {selectedElement.type === "button" && (
              <ButtonPropertiesPanel
                element={selectedElement}
                updateElement={updateElement}
                deleteElement={deleteElement}
              />
            )}

            {selectedElement.type === "divider" && (
              <DividerPropertiesPanel
                element={selectedElement}
                updateElement={updateElement}
                deleteElement={deleteElement}
              />
            )}

            {selectedElement.type === "social" && (
              <SocialPropertiesPanel
                element={selectedElement}
                updateElement={updateElement}
                updateElementStyle={updateElementStyle}
                deleteElement={deleteElement}
              />
            )}
          </div>
        </div>
      </>
    );
  }
);

PropertiesPanel.displayName = "PropertiesPanel";

export default PropertiesPanel;
