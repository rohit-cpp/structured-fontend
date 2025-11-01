import React from "react";
import ElementRenderer from "../ElementRenderer";

/**
 * Container for rendering all elements
 */
const ElementsContainer = ({
  elements,
  activeView,
  selectedElementId,
  globalSettings,
  updateElement,
  handleImageUpload,
  deleteElement,
  duplicateElement,
  setSelectedElementId,
  handleDragStart,
  handleDragEnter,
  handleDragEnd,
}) => {
  return (
    <div className="elements-container">
      {elements.map((element) => (
        <div key={element.id} className="element-wrapper">
          <ElementRenderer
            element={{
              ...element,
              styles: {
                ...element.styles,
                // Apply element-specific font or fall back to global
                fontFamily:
                  element.styles?.fontFamily ||
                  globalSettings.fontFamily ||
                  "Arial, sans-serif",
              },
            }}
            updateElement={updateElement}
            handleImageUpload={handleImageUpload}
            selected={
              activeView === "editor" && element.id === selectedElementId
            }
            activeView={activeView}
            setSelectedElementId={setSelectedElementId}
            globalSettings={globalSettings}
            deleteElement={deleteElement}
            duplicateElement={duplicateElement}
            handleDragStart={handleDragStart}
            handleDragEnter={handleDragEnter}
            handleDragEnd={handleDragEnd}
          />
        </div>
      ))}
    </div>
  );
};

export default ElementsContainer;
