// ElementRenderer.jsx
import React, { useRef, useState, useEffect } from "react";
import { Image as ImageIcon } from "lucide-react";

// Import utilities
import {
  normalizeWeight,
  getConsistentTextAlign,
  buildSpacing,
  composeCornerRadius,
  getBorderStyles,
  getShapeBorderRadius,
  getShapeClipPath,
  isPolygonShape,
  isBrowser,
} from "../utils";

// Import components
import { getIconComponent } from "./icons/socialIcons";
import EditableWrapper from "./EditableWrapper";
import ResizableElementWrapper from "./ResizableElementWrapper";

/**
 * Main Element Renderer Component
 */
const ElementRenderer = ({
  element,
  activeView = "editor",
  isSelected = false,
  onSelect,
  onDelete,
  onDuplicate,
  onUpdate,
  handleImageUpload,
  addElement,
}) => {
  const [editingTextId, setEditingTextId] = useState(null);
  const [textValue, setTextValue] = useState(element.content || "");
  const textareaRef = useRef(null);

  const isEditable = activeView === "editor";
  const isPreview = activeView === "preview";

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea && editingTextId === element.id) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [textValue, editingTextId, element.id]);

  // Handle clicking outside textarea to save
  useEffect(() => {
    if (!isBrowser()) return;

    const handleClickOutside = (e) => {
      if (
        textareaRef.current &&
        !textareaRef.current.contains(e.target) &&
        editingTextId === element.id
      ) {
        saveTextChanges();
      }
    };

    if (editingTextId === element.id) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [editingTextId, textValue, element.id]);

  const saveTextChanges = () => {
    if (editingTextId === element.id) {
      onUpdate(element.id, { content: textValue });
      setEditingTextId(null);
    }
  };

  const startEditing = () => {
    if (!isEditable) return;
    setEditingTextId(element.id);
    setTextValue(element.content || "");
  };

  // Get computed styles with defaults
  const getElementStyles = () => {
    const baseStyles = element.styles || {};

    return {
      fontFamily: baseStyles.fontFamily || "Arial, sans-serif",
      fontSize: baseStyles.fontSize || "16px",
      fontWeight: normalizeWeight(baseStyles.fontWeight || 400),
      fontStyle: baseStyles.fontStyle || "normal",
      textDecoration: baseStyles.textDecoration || "none",
      color: baseStyles.color || "#333333",
      backgroundColor: baseStyles.backgroundColor || "transparent",
      textAlign: getConsistentTextAlign(baseStyles.textAlign || "left"),
      lineHeight: baseStyles.lineHeight || "1.5",
      padding: buildSpacing(baseStyles, "padding") || "12px",
      margin: buildSpacing(baseStyles, "margin") || "0",
      borderRadius: composeCornerRadius(baseStyles, "0px"),
      border: getBorderStyles(baseStyles),
      boxShadow: baseStyles.boxShadow || "none",
      opacity: baseStyles.opacity || "1",
      width: baseStyles.width || "auto",
      height: baseStyles.height || "auto",
    };
  };

  const styles = getElementStyles();

  // Render different element types
  const renderElementContent = () => {
    switch (element.type) {
      case "header":
        return renderHeader();
      case "text":
        return renderText();
      case "button":
        return renderButton();
      case "image":
        return renderImage();
      case "divider":
        return renderDivider();
      case "social":
        return renderSocial();
      case "shape":
        return renderShape();
      case "section":
        return renderSection();
      default:
        return <div>Unknown element type: {element.type}</div>;
    }
  };

  const renderHeader = () => {
    const isEditing = editingTextId === element.id;

    if (isEditing) {
      return (
        <textarea
          ref={textareaRef}
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          onBlur={saveTextChanges}
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.ctrlKey) {
              saveTextChanges();
            }
          }}
          autoFocus
          className="w-full resize-none outline-none bg-transparent"
          style={{
            fontFamily: styles.fontFamily,
            fontSize: styles.fontSize,
            fontWeight: styles.fontWeight,
            color: styles.color,
            textAlign: styles.textAlign,
            lineHeight: styles.lineHeight,
            padding: styles.padding,
            minHeight: "60px",
          }}
        />
      );
    }

    return (
      <EditableWrapper
        element={element}
        isEditable={isEditable}
        tooltip="Double-click to edit"
        onDoubleClick={startEditing}
      >
        <h2
          style={{
            fontFamily: styles.fontFamily,
            fontSize: styles.fontSize,
            fontWeight: styles.fontWeight,
            fontStyle: styles.fontStyle,
            textDecoration: styles.textDecoration,
            color: styles.color,
            textAlign: styles.textAlign,
            lineHeight: styles.lineHeight,
            padding: styles.padding,
            margin: "0",
            backgroundColor: styles.backgroundColor,
            borderRadius: styles.borderRadius,
            border: styles.border,
            boxShadow: styles.boxShadow,
            width: "100%",
            wordWrap: "break-word",
            whiteSpace: "pre-wrap",
          }}
        >
          {element.content || "Header"}
        </h2>
      </EditableWrapper>
    );
  };

  const renderText = () => {
    const isEditing = editingTextId === element.id;

    if (isEditing) {
      return (
        <textarea
          ref={textareaRef}
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          onBlur={saveTextChanges}
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.ctrlKey) {
              saveTextChanges();
            }
          }}
          autoFocus
          className="w-full resize-none outline-none bg-transparent"
          style={{
            fontFamily: styles.fontFamily,
            fontSize: styles.fontSize,
            fontWeight: styles.fontWeight,
            color: styles.color,
            textAlign: styles.textAlign,
            lineHeight: styles.lineHeight,
            padding: styles.padding,
            minHeight: "40px",
          }}
        />
      );
    }

    return (
      <EditableWrapper
        element={element}
        isEditable={isEditable}
        tooltip="Double-click to edit"
        onDoubleClick={startEditing}
      >
        <div
          style={{
            fontFamily: styles.fontFamily,
            fontSize: styles.fontSize,
            fontWeight: styles.fontWeight,
            fontStyle: styles.fontStyle,
            textDecoration: styles.textDecoration,
            color: styles.color,
            textAlign: styles.textAlign,
            lineHeight: styles.lineHeight,
            padding: styles.padding,
            margin: "0",
            backgroundColor: styles.backgroundColor,
            borderRadius: styles.borderRadius,
            border: styles.border,
            boxShadow: styles.boxShadow,
            width: "100%",
            wordWrap: "break-word",
            whiteSpace: "pre-wrap",
          }}
        >
          {element.content || "Text content"}
        </div>
      </EditableWrapper>
    );
  };

  const renderButton = () => {
    const isEditing = editingTextId === element.id;

    if (isEditing) {
      return (
        <input
          type="text"
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          onBlur={saveTextChanges}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              saveTextChanges();
            }
          }}
          autoFocus
          className="w-full text-center outline-none bg-transparent"
          style={{
            fontFamily: styles.fontFamily,
            fontSize: styles.fontSize,
            fontWeight: styles.fontWeight,
            color: styles.color,
            padding: styles.padding,
          }}
        />
      );
    }

    const buttonContent = (
      <div
        style={{
          fontFamily: styles.fontFamily,
          fontSize: styles.fontSize,
          fontWeight: styles.fontWeight,
          fontStyle: styles.fontStyle,
          textDecoration: styles.textDecoration,
          color: styles.color,
          backgroundColor: styles.backgroundColor,
          textAlign: "center",
          padding: styles.padding,
          margin: "0",
          borderRadius: styles.borderRadius,
          border: styles.border,
          boxShadow: styles.boxShadow,
          cursor: isPreview ? "pointer" : "default",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {element.content || "Button"}
      </div>
    );

    if (isPreview && element.link) {
      return (
        <a
          href={element.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none", width: "100%", height: "100%" }}
        >
          {buttonContent}
        </a>
      );
    }

    return (
      <EditableWrapper
        element={element}
        isEditable={isEditable}
        tooltip="Double-click to edit"
        onDoubleClick={startEditing}
      >
        {buttonContent}
      </EditableWrapper>
    );
  };

  const renderImage = () => {
    const shapeType = element.styles?.shapeType || "rectangle";
    const isPoly = isPolygonShape(shapeType);
    const imgRadius = getShapeBorderRadius(shapeType, element.styles);
    const imgClip = getShapeClipPath(shapeType);

    const containerStyle = {
      width: "100%",
      height: "100%",
      overflow: "hidden",
      borderRadius: isPoly ? "0px" : imgRadius,
      clipPath: isPoly ? imgClip : "none",
      WebkitClipPath: isPoly ? imgClip : "none",
      border: getBorderStyles(element.styles || {}),
      boxShadow: element.styles?.boxShadow || "none",
      position: "relative",
      backgroundColor: "#f5f5f5",
    };

    if (
      element.content &&
      (element.content.startsWith("data:") ||
        element.content.startsWith("http"))
    ) {
      return (
        <div style={containerStyle}>
          <img
            src={element.content}
            alt="Newsletter content"
            style={{
              width: "100%",
              height: "100%",
              objectFit: element.styles?.objectFit || "cover",
              display: "block",
            }}
          />
        </div>
      );
    }

    // Image placeholder
    return (
      <div
        style={{
          ...containerStyle,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "2px dashed #cbd5e0",
          cursor: isEditable ? "pointer" : "default",
        }}
        onClick={() => {
          if (isEditable) {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";
            input.onchange = (e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleImageUpload(element.id, file);
              }
            };
            input.click();
          }
        }}
      >
        <ImageIcon className="w-12 h-12 text-gray-400 mb-2" />
        <span className="text-sm text-gray-500">
          {isEditable ? "Click to upload image" : "No image"}
        </span>
      </div>
    );
  };

  const renderDivider = () => {
    return (
      <div
        style={{
          width: "100%",
          height: element.styles?.height || "2px",
          backgroundColor: element.styles?.backgroundColor || "#d1d5db",
          borderRadius: styles.borderRadius,
          margin: styles.margin,
          padding: styles.padding,
          border: styles.border,
          boxShadow: styles.boxShadow,
          opacity: styles.opacity,
        }}
      />
    );
  };

  const renderSocial = () => {
    const icons = element.icons || [];

    return (
      <div
        style={{
          textAlign: styles.textAlign,
          backgroundColor: styles.backgroundColor,
          padding: styles.padding,
          margin: styles.margin,
          borderRadius: styles.borderRadius,
          border: styles.border,
          boxShadow: styles.boxShadow,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: element.styles?.gap || "12px",
            justifyContent:
              styles.textAlign === "left"
                ? "flex-start"
                : styles.textAlign === "right"
                ? "flex-end"
                : "center",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {icons.map((icon) => (
            <a
              key={icon.id}
              href={isPreview ? icon.url : "#"}
              target={isPreview ? "_blank" : undefined}
              rel={isPreview ? "noopener noreferrer" : undefined}
              style={{
                color:
                  element.styles?.iconColor || element.styles?.color || "#666",
                transition: "opacity 0.2s",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={(e) => {
                if (!isPreview) e.preventDefault();
              }}
            >
              {getIconComponent(icon.platform)}
            </a>
          ))}
        </div>
      </div>
    );
  };

  const renderShape = () => {
    const shapeType = element.styles?.shapeType || "rectangle";
    const isPoly = isPolygonShape(shapeType);
    const shapeRadius = getShapeBorderRadius(shapeType, element.styles);
    const shapeClip = getShapeClipPath(shapeType);

    const getFillStyle = () => {
      const fillType = element.styles?.fillType || "solid";
      switch (fillType) {
        case "linear":
          return `linear-gradient(${
            element.styles?.gradientDirection || "0deg"
          }, ${element.styles?.gradientStartColor || "#3b82f6"}, ${
            element.styles?.gradientEndColor || "#1e40af"
          })`;
        case "radial":
          return `radial-gradient(circle, ${
            element.styles?.gradientStartColor || "#3b82f6"
          }, ${element.styles?.gradientEndColor || "#1e40af"})`;
        case "none":
          return "transparent";
        default:
          return element.styles?.backgroundColor || "#3b82f6";
      }
    };

    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: getFillStyle(),
          borderRadius: isPoly ? "0px" : shapeRadius,
          clipPath: isPoly ? shapeClip : "none",
          WebkitClipPath: isPoly ? shapeClip : "none",
          border: getBorderStyles(element.styles || {}),
          boxShadow: element.styles?.boxShadow || "none",
          opacity: element.styles?.opacity || "1",
        }}
      />
    );
  };

  const renderSection = () => {
    return (
      <div
        style={{
          backgroundColor: styles.backgroundColor,
          padding: styles.padding,
          margin: styles.margin,
          borderRadius: styles.borderRadius,
          border: styles.border,
          boxShadow: styles.boxShadow,
          width: "100%",
        }}
      >
        {element.children &&
          element.children.map((child) => (
            <ElementRenderer
              key={child.id}
              element={child}
              activeView={activeView}
              isSelected={false}
              onSelect={() => {}}
              onDelete={onDelete}
              onDuplicate={onDuplicate}
              onUpdate={onUpdate}
              handleImageUpload={handleImageUpload}
              addElement={addElement}
            />
          ))}
      </div>
    );
  };

  return (
    <ResizableElementWrapper
      element={element}
      updateElement={onUpdate}
      selected={isSelected}
      onSelect={onSelect}
      activeView={activeView}
    >
      {renderElementContent()}
    </ResizableElementWrapper>
  );
};

export default ElementRenderer;
