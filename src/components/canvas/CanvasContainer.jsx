import React from "react";
import { CANVAS_DEFAULTS, VIEW_MODES } from "../../constants/canvasConstants";
import EmptyCanvasState from "./EmptyCanvasState";
import ElementsContainer from "./ElementsContainer";

/**
 * Inner canvas container with newsletter content
 */
const CanvasContainer = React.forwardRef(
  (
    {
      elements,
      activeView,
      selectedElementId,
      setSelectedElementId,
      globalSettings,
      updateElement,
      handleImageUpload,
      deleteElement,
      duplicateElement,
      handleDragStart,
      handleDragEnter,
      handleDragEnd,
    },
    ref
  ) => {
    const handleCanvasClick = (e) => {
      if (
        activeView === VIEW_MODES.EDITOR &&
        (e.target.classList.contains("newsletter-canvas") ||
          e.target.classList.contains("shadow-lg"))
      ) {
        setSelectedElementId(null);
      }
    };

    return (
      <div
        ref={ref}
        className={`newsletter-canvas mx-auto ${
          activeView === VIEW_MODES.EDITOR ? "shadow-lg" : ""
        } ${activeView === VIEW_MODES.PREVIEW ? "export-preview" : ""}`}
        style={{
          maxWidth: globalSettings.maxWidth || CANVAS_DEFAULTS.maxWidth,
          minHeight: globalSettings.minHeight || CANVAS_DEFAULTS.minHeight,
          backgroundColor:
            globalSettings.newsletterColor || CANVAS_DEFAULTS.newsletterColor,
          padding:
            activeView === VIEW_MODES.PREVIEW ? "0" : CANVAS_DEFAULTS.padding,
          margin: "auto",
          position: "relative",
          fontFamily: globalSettings.fontFamily || CANVAS_DEFAULTS.fontFamily,
          overflow: "hidden",
        }}
        onClick={handleCanvasClick}
      >
        {elements.length === 0 ? (
          <EmptyCanvasState />
        ) : (
          <ElementsContainer
            elements={elements}
            activeView={activeView}
            selectedElementId={selectedElementId}
            globalSettings={globalSettings}
            updateElement={updateElement}
            handleImageUpload={handleImageUpload}
            deleteElement={deleteElement}
            duplicateElement={duplicateElement}
            setSelectedElementId={setSelectedElementId}
            handleDragStart={handleDragStart}
            handleDragEnter={handleDragEnter}
            handleDragEnd={handleDragEnd}
          />
        )}
      </div>
    );
  }
);

CanvasContainer.displayName = "CanvasContainer";

export default CanvasContainer;
