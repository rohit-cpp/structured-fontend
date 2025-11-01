import React, { forwardRef } from "react";
import {
  CANVAS_DEFAULTS,
  CANVAS_STYLES,
} from "../../constants/canvasConstants";
import { useCanvasDrop } from "../../hooks/useCanvasDrop";
import CanvasContainer from "./CanvasContainer";

/**
 * Main Editor Canvas Component
 * Refactored with clean architecture
 */
const EditorCanvas = forwardRef(
  (
    {
      elements,
      activeView,
      selectedElementId,
      setSelectedElementId,
      addElement,
      deleteElement,
      duplicateElement,
      globalSettings,
      updateElement,
      handleImageUpload,
      handleDragStart,
      handleDragEnter,
      handleDragEnd,
    },
    ref
  ) => {
    // Use custom hook for drop handling
    const { handleDrop, handleDragOver } = useCanvasDrop(
      ref,
      globalSettings,
      addElement
    );

    return (
      <div
        className="flex-1 overflow-y-auto p-6"
        style={{
          backgroundColor:
            globalSettings.backgroundColor || CANVAS_DEFAULTS.backgroundColor,
          backgroundImage: CANVAS_STYLES.backgroundImage,
          backgroundSize: CANVAS_STYLES.backgroundSize,
          backgroundPosition: CANVAS_STYLES.backgroundPosition,
        }}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <CanvasContainer
          ref={ref}
          elements={elements}
          activeView={activeView}
          selectedElementId={selectedElementId}
          setSelectedElementId={setSelectedElementId}
          globalSettings={globalSettings}
          updateElement={updateElement}
          handleImageUpload={handleImageUpload}
          deleteElement={deleteElement}
          duplicateElement={duplicateElement}
          handleDragStart={handleDragStart}
          handleDragEnter={handleDragEnter}
          handleDragEnd={handleDragEnd}
        />
      </div>
    );
  }
);

EditorCanvas.displayName = "EditorCanvas";

export default EditorCanvas;
