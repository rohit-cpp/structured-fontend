import React, { useRef, useState, useEffect } from "react";

/**
 * Improved ResizableElementWrapper with better size handling
 */
const ResizableElementWrapper = ({
  children,
  element,
  updateElement,
  selected,
  onSelect,
  activeView,
}) => {
  const elementRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [startSize, setStartSize] = useState({ width: 0, height: 0 });
  const [handleType, setHandleType] = useState(null);

  // Only apply positioning for non-section elements in editor mode
  const shouldUseAbsolutePositioning =
    (activeView === "editor" || activeView === "preview") &&
    element.type !== "section";

  const onMouseDown = (e, type) => {
    if (activeView !== "editor") return;

    e.stopPropagation();
    setIsResizing(true);
    setHandleType(type);
    setStartPos({ x: e.clientX, y: e.clientY });

    const rect = elementRef.current?.getBoundingClientRect();
    if (rect) {
      setStartSize({
        width: rect.width,
        height: rect.height,
      });
    }
  };

  const onMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
    setHandleType(null);
  };

  const onMouseMove = (e) => {
    if (!isResizing || !elementRef.current || activeView !== "editor") return;

    const dx = e.clientX - startPos.x;
    const dy = e.clientY - startPos.y;

    let newWidth = startSize.width;
    let newHeight = startSize.height;

    // Handle different resize directions
    switch (handleType) {
      case "top-left":
        newWidth = Math.max(50, startSize.width - dx);
        newHeight = Math.max(30, startSize.height - dy);
        break;
      case "top-right":
        newWidth = Math.max(50, startSize.width + dx);
        newHeight = Math.max(30, startSize.height - dy);
        break;
      case "bottom-left":
        newWidth = Math.max(50, startSize.width - dx);
        newHeight = Math.max(30, startSize.height + dy);
        break;
      case "bottom-right":
        newWidth = Math.max(50, startSize.width + dx);
        newHeight = Math.max(30, startSize.height + dy);
        break;
      case "top":
        newHeight = Math.max(30, startSize.height - dy);
        break;
      case "right":
        newWidth = Math.max(50, startSize.width + dx);
        break;
      case "bottom":
        newHeight = Math.max(30, startSize.height + dy);
        break;
      case "left":
        newWidth = Math.max(50, startSize.width - dx);
        break;
      default:
        break;
    }

    updateElement(element.id, {
      styles: {
        ...element.styles,
        width: `${Math.round(newWidth)}px`,
        height: `${Math.round(newHeight)}px`,
      },
    });
  };

  const onDragMouseDown = (e) => {
    if (activeView !== "editor") return;

    e.stopPropagation();
    setIsDragging(true);
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const onDragMouseMove = (e) => {
    if (!isDragging || isResizing || activeView !== "editor") return;

    const dx = e.clientX - startPos.x;
    const dy = e.clientY - startPos.y;

    const currentLeft = parseFloat(element.styles?.left) || 0;
    const currentTop = parseFloat(element.styles?.top) || 0;

    updateElement(element.id, {
      styles: {
        ...element.styles,
        left: `${currentLeft + dx}px`,
        top: `${currentTop + dy}px`,
      },
    });

    setStartPos({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    if (activeView !== "editor") return;

    const handleMouseMove = (e) => {
      onMouseMove(e);
      onDragMouseMove(e);
    };

    const handleMouseUp = () => {
      onMouseUp();
    };

    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, activeView]);

  const resizeHandles = [
    { type: "top-left", className: "top-0 left-0 cursor-nwse-resize" },
    {
      type: "top",
      className: "top-0 left-1/2 -translate-x-1/2 cursor-ns-resize",
    },
    { type: "top-right", className: "top-0 right-0 cursor-nesw-resize" },
    {
      type: "right",
      className: "top-1/2 right-0 -translate-y-1/2 cursor-ew-resize",
    },
    { type: "bottom-right", className: "bottom-0 right-0 cursor-nwse-resize" },
    {
      type: "bottom",
      className: "bottom-0 left-1/2 -translate-x-1/2 cursor-ns-resize",
    },
    { type: "bottom-left", className: "bottom-0 left-0 cursor-nesw-resize" },
    {
      type: "left",
      className: "top-1/2 left-0 -translate-y-1/2 cursor-ew-resize",
    },
  ];

  const wrapperStyles = shouldUseAbsolutePositioning
    ? {
        position: "absolute",
        left: element.styles?.left || "20px",
        top: element.styles?.top || "20px",
        width: element.styles?.width || "auto",
        height: element.styles?.height || "50px",
        zIndex: selected ? 10 : 1,
      }
    : {
        position: "relative",
        width: element.styles?.width || "100%",
        height: element.styles?.height || "50px",
        margin: element.styles?.margin || "0",
        padding: element.styles?.padding || "0",
      };

  return (
    <div
      className={`${
        selected && activeView === "editor" ? "ring-2 ring-blue-500" : ""
      } ${activeView === "editor" ? "cursor-pointer" : ""} element-container`}
      ref={elementRef}
      style={{ ...wrapperStyles, touchAction: "none" }}
      onMouseDown={(e) => {
        if (activeView === "editor") {
          e.stopPropagation();
          onSelect();
        }
      }}
    >
      {/* Editor controls - only show in editor mode */}
      {selected && activeView === "editor" && (
        <>
          {/* Drag Handle - Left */}
          <div
            onMouseDown={onDragMouseDown}
            className="absolute top-1/2 -translate-y-1/2 left-[-30px] w-6 h-6 bg-blue-500 rounded cursor-move z-20 flex items-center justify-center text-white text-xs shadow"
            title="Drag element"
            style={{ userSelect: "none" }}
          >
            ⋮⋮
          </div>

          {/* Drag Handle - Right */}
          <div
            onMouseDown={onDragMouseDown}
            className="absolute top-1/2 -translate-y-1/2 right-[-30px] w-6 h-6 bg-blue-500 rounded cursor-move z-20 flex items-center justify-center text-white text-xs shadow"
            title="Drag element"
            style={{ userSelect: "none" }}
          >
            ⋮⋮
          </div>

          {/* Drag Handle - Top */}
          <div
            onMouseDown={onDragMouseDown}
            className="absolute left-1/2 -translate-x-1/2 top-[-30px] w-6 h-6 bg-blue-500 rounded cursor-move z-20 flex items-center justify-center text-white text-xs shadow"
            title="Drag element"
            style={{ userSelect: "none" }}
          >
            ⋯
          </div>

          {/* Drag Handle - Bottom */}
          <div
            onMouseDown={onDragMouseDown}
            className="absolute left-1/2 -translate-x-1/2 bottom-[-30px] w-6 h-6 bg-blue-500 rounded cursor-move z-20 flex items-center justify-center text-white text-xs shadow"
            title="Drag element"
            style={{ userSelect: "none" }}
          >
            ⋯
          </div>

          {/* Resize Handles - only for resizable elements */}
          {element.type !== "divider" &&
            resizeHandles.map((handle) => (
              <div
                key={handle.type}
                className={`absolute w-3 h-3 bg-blue-500 border border-white z-10 ${handle.className}`}
                onMouseDown={(e) => onMouseDown(e, handle.type)}
                style={{ userSelect: "none" }}
              />
            ))}
        </>
      )}

      {children}
    </div>
  );
};

export default ResizableElementWrapper;
