// EditorCanvas.jsx

import React, { forwardRef } from "react";
import ElementRenderer from "./ElementRenderer";
import { Mail } from "lucide-react";

/**
 * EditorCanvas Component
 * Main canvas area for the newsletter editor with drag-and-drop functionality
 *
 * @param {Object} props - Component props
 * @param {Array} props.elements - Array of newsletter elements
 * @param {Function} props.setElements - Function to update elements
 * @param {string} props.activeView - Current view mode ('editor' or 'preview')
 * @param {string} props.selectedElementId - ID of currently selected element
 * @param {Function} props.setSelectedElementId - Function to update selected element
 * @param {Function} props.addElement - Function to add new element
 * @param {Function} props.deleteElement - Function to delete element
 * @param {Function} props.duplicateElement - Function to duplicate element
 * @param {Object} props.globalSettings - Global newsletter settings
 * @param {Function} props.updateElement - Function to update element
 * @param {Function} props.handleImageUpload - Function to handle image uploads
 * @param {Function} props.handleDragStart - Drag start handler
 * @param {Function} props.handleDragEnter - Drag enter handler
 * @param {Function} props.handleDragEnd - Drag end handler
 * @param {React.Ref} ref - Forwarded ref to canvas element
 */
const EditorCanvas = forwardRef(
  (
    {
      elements,
      setElements,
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
    // ============================================================================
    // CONSTANTS & HELPERS
    // ============================================================================

    const DRAG_OFFSET_X = 350;
    const ELEMENT_SPACING = 120;
    const DEFAULT_ELEMENT_WIDTH = 300;
    const DEFAULT_ELEMENT_HEIGHT = 100;

    /**
     * Clamp value between min and max
     */
    const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

    /**
     * Get canvas dimensions
     */
    const getCanvasDimensions = (canvasRect) => {
      const width =
        canvasRect?.width ||
        parseInt((globalSettings.maxWidth || "600").toString(), 10);
      const height =
        canvasRect?.height ||
        parseInt((globalSettings.minHeight || "800").toString(), 10);
      return { width, height };
    };

    /**
     * Calculate clamped position for element
     */
    const calculateElementPosition = (x, y, canvasRect, offsetX = 0) => {
      const { width: canvasW, height: canvasH } =
        getCanvasDimensions(canvasRect);

      const rawLeft = x - offsetX;
      const rawTop = y;

      const clampedLeft = clamp(rawLeft, 0, canvasW - DEFAULT_ELEMENT_WIDTH);
      const clampedTop = clamp(rawTop, 0, canvasH - DEFAULT_ELEMENT_HEIGHT);

      return {
        left: `${clampedLeft}px`,
        top: `${clampedTop}px`,
      };
    };

    // ============================================================================
    // SECTION TEMPLATES
    // ============================================================================

    /**
     * Get predefined section elements based on section type
     */
    const getSectionElements = (sectionType) => {
      const sectionTemplates = {
        "header-text": [
          { type: "header", content: "Section Header" },
          {
            type: "text",
            content: "This is the text content for this section.",
          },
        ],
        "header-text-divider": [
          { type: "header", content: "Section Header" },
          {
            type: "text",
            content: "This is the text content for this section.",
          },
          { type: "divider", content: "" },
        ],
        "header-text-button": [
          { type: "header", content: "Call to Action" },
          {
            type: "text",
            content: "Here's some compelling text to encourage action.",
          },
          { type: "button", content: "Take Action", link: "#" },
        ],
        "image-text": [
          { type: "image", content: "" },
          { type: "text", content: "Description text for the image above." },
        ],
        "image-header-text": [
          { type: "image", content: "" },
          { type: "header", content: "Featured Content" },
          {
            type: "text",
            content: "Detailed description of the featured content above.",
          },
        ],
        "header-divider-text-image": [
          { type: "header", content: "Header" },
          { type: "divider", content: "" },
          { type: "text", content: "Text content." },
          { type: "image", content: "" },
        ],
        "image-header-text-button": [
          { type: "image", content: "" },
          { type: "header", content: "Featured Content" },
          {
            type: "text",
            content: "Detailed description of the featured content above.",
          },
          { type: "button", content: "Learn More", link: "#" },
        ],
        "header-text-image-button": [
          { type: "header", content: "Header" },
          { type: "text", content: "Text content." },
          { type: "image", content: "" },
          { type: "button", content: "Button Text", link: "#" },
        ],
        "header-image-text-social": [
          { type: "header", content: "Header" },
          { type: "image", content: "" },
          { type: "text", content: "Text content." },
          {
            type: "social",
            content: "",
            icons: [
              { id: 1, platform: "facebook", url: "https://facebook.com" },
              { id: 2, platform: "twitter", url: "https://twitter.com" },
              { id: 3, platform: "instagram", url: "https://instagram.com" },
            ],
          },
        ],
        "image-header-divider-text": [
          { type: "image", content: "" },
          { type: "header", content: "Header" },
          { type: "divider", content: "" },
          { type: "text", content: "Text content." },
        ],
        "header-text-divider-image-button": [
          { type: "header", content: "Header" },
          { type: "text", content: "Text content." },
          { type: "divider", content: "" },
          { type: "image", content: "" },
          { type: "button", content: "Button Text", link: "#" },
        ],
        "header-text-social-button": [
          { type: "header", content: "Header" },
          { type: "text", content: "Text content." },
          {
            type: "social",
            content: "",
            icons: [
              { id: 1, platform: "facebook", url: "https://facebook.com" },
              { id: 2, platform: "twitter", url: "https://twitter.com" },
              { id: 3, platform: "instagram", url: "https://instagram.com" },
            ],
          },
          { type: "button", content: "Button Text", link: "#" },
        ],
        "image-image-header-text": [
          { type: "image", content: "" },
          { type: "image", content: "" },
          { type: "header", content: "Header" },
          { type: "text", content: "Text content." },
        ],
        "header-divider-image-text-button-social": [
          { type: "header", content: "Header" },
          { type: "divider", content: "" },
          { type: "image", content: "" },
          { type: "text", content: "Text content." },
          { type: "button", content: "Button Text", link: "#" },
          {
            type: "social",
            content: "",
            icons: [
              { id: 1, platform: "facebook", url: "https://facebook.com" },
              { id: 2, platform: "twitter", url: "https://twitter.com" },
              { id: 3, platform: "instagram", url: "https://instagram.com" },
            ],
          },
        ],
        "header-text-image-image-divider-button": [
          { type: "header", content: "Header" },
          { type: "text", content: "Text content." },
          { type: "image", content: "" },
          { type: "image", content: "" },
          { type: "divider", content: "" },
          { type: "button", content: "Button Text", link: "#" },
        ],
        "header-image-divider-text-social-button": [
          { type: "header", content: "Header" },
          { type: "image", content: "" },
          { type: "divider", content: "" },
          { type: "text", content: "Text content." },
          {
            type: "social",
            content: "",
            icons: [
              { id: 1, platform: "facebook", url: "https://facebook.com" },
              { id: 2, platform: "twitter", url: "https://twitter.com" },
              { id: 3, platform: "instagram", url: "https://instagram.com" },
            ],
          },
          { type: "button", content: "Button Text", link: "#" },
        ],
      };

      return (
        sectionTemplates[sectionType] || [
          { type: "text", content: "Sample content." },
        ]
      );
    };

    // ============================================================================
    // DROP HANDLERS
    // ============================================================================

    /**
     * Handle single element drop
     */
    const handleSingleElementDrop = (type, x, y, canvasRect) => {
      const position = calculateElementPosition(
        x,
        y,
        canvasRect,
        DRAG_OFFSET_X
      );
      addElement(type, position);
    };

    /**
     * Handle section drop (multiple elements)
     */
    const handleSectionDrop = (sectionType, x, y, canvasRect) => {
      const elementsToAdd = getSectionElements(sectionType);
      let yOffset = y;

      elementsToAdd.forEach((elementData) => {
        const position = calculateElementPosition(
          x,
          yOffset,
          canvasRect,
          DRAG_OFFSET_X
        );

        const elementOptions = {
          ...position,
          content: elementData.content,
        };

        // Add optional properties if they exist
        if (elementData.icons) {
          elementOptions.icons = elementData.icons;
        }
        if (elementData.link) {
          elementOptions.link = elementData.link;
        }

        addElement(elementData.type, elementOptions);

        yOffset += ELEMENT_SPACING;
      });
    };

    /**
     * Main drop handler
     */
    const handleDrop = (e) => {
      e.preventDefault();

      const canvasEl = ref?.current;
      const canvasRect = canvasEl?.getBoundingClientRect();
      if (!canvasRect) return;

      const x = e.clientX - canvasRect.left;
      const y = e.clientY - canvasRect.top;

      const type = e.dataTransfer.getData("type");
      const sectionDropType = e.dataTransfer.getData("sectionDropType");

      // Handle single element drop
      if (type) {
        handleSingleElementDrop(type, x, y, canvasRect);
        return;
      }

      // Handle section drop
      if (sectionDropType) {
        handleSectionDrop(sectionDropType, x, y, canvasRect);
        return;
      }
    };

    // ============================================================================
    // EVENT HANDLERS
    // ============================================================================

    /**
     * Handle canvas click to deselect elements
     */
    const handleCanvasClick = (e) => {
      if (
        activeView === "editor" &&
        (e.target.classList.contains("newsletter-canvas") ||
          e.target.classList.contains("shadow-lg"))
      ) {
        setSelectedElementId(null);
      }
    };

    /**
     * Prevent default drag over behavior
     */
    const handleDragOver = (e) => {
      e.preventDefault();
    };

    // ============================================================================
    // RENDER
    // ============================================================================

    return (
      <div
        className="flex-1 overflow-y-auto p-8"
        style={{
          backgroundColor: globalSettings.backgroundColor || "#f8f9fa",
          backgroundImage:
            "radial-gradient(circle, rgba(197,7,216,0.08) 1px, transparent 1px), radial-gradient(circle, rgba(59,130,246,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px, 40px 40px",
          backgroundPosition: "0 0, 16px 16px",
        }}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div
          ref={ref}
          className={`newsletter-canvas mx-auto transition-all duration-300 ${
            activeView === "editor" ? "shadow-[0_8px_32px_rgba(0,0,0,0.12)]" : ""
          } ${activeView === "preview" ? "export-preview" : ""}`}
          style={{
            maxWidth: globalSettings.maxWidth,
            minHeight: globalSettings.minHeight || "800px",
            backgroundColor: globalSettings.newsletterColor,
            padding: activeView === "preview" ? "0" : "24px",
            margin: "auto",
            position: "relative",
            fontFamily: globalSettings.fontFamily || "Arial, sans-serif",
            overflow: "hidden",
            borderRadius: activeView === "editor" ? "16px" : "0",
            border: activeView === "editor" ? "1px solid rgba(0,0,0,0.06)" : "none",
          }}
          onClick={handleCanvasClick}
        >
          {elements.length === 0 ? (
            // Empty state
            <div className="text-center py-20 px-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 mb-6 shadow-[0_4px_16px_rgba(197,7,216,0.1)]">
                <Mail className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-700 font-medium text-base mb-2">
                Start Building Your Newsletter
              </p>
              <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                Add elements from the sidebar to start building your newsletter. Try dragging individual elements or pre-built sections.
              </p>
            </div>
          ) : (
            // Elements rendering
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
                    activeView={activeView}
                    isSelected={
                      activeView === "editor" &&
                      element.id === selectedElementId
                    }
                    onSelect={() => setSelectedElementId(element.id)}
                    onDelete={deleteElement}
                    onDuplicate={duplicateElement}
                    onUpdate={updateElement}
                    handleImageUpload={handleImageUpload}
                    addElement={addElement}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
);

EditorCanvas.displayName = "EditorCanvas";

export default EditorCanvas;
