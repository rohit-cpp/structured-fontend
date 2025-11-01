import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Accordion } from "../ui/accordion";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";

// Hooks
import { useElementUpdate } from "../../hooks/useElementUpdate";
import { useImageUpload } from "../../hooks/useImageUpload";

// Shared Components
import ImageSourceSection from "./shared/ImageSourceSection";
import ImageShapeSection from "./shared/ImageShapeSection";
import ImageDimensionsSection from "./shared/ImageDimensionsSection";
import ImageStylingSection from "./shared/ImageStylingSection";
import LayeringSection from "./shared/LayeringSection";
import DeleteButton from "./shared/DeleteButton";

// Utilities
import {
  getShapeBorderRadius,
  getShapeClipPath,
  isPolygonShape,
} from "../../utils/imageShapeUtils";

/**
 * Image Properties Panel Component
 * Refactored with clean architecture and proper separation of concerns
 */
export default function ImagePropertiesPanel({
  element,
  updateElement,
  deleteElement,
  handleImageUpload,
}) {
  // Guard clause
  if (!element) return null;

  // Custom hooks
  const { updateStyle, updateProperty } = useElementUpdate(
    element,
    updateElement
  );

  const { fileInputRef, isImagePresent, handleFileChange, triggerFileInput } =
    useImageUpload(element, handleImageUpload);

  // Handle shape changes with proper corner radius logic
  const handleShapeChange = (shapeType) => {
    const updatedStyles = {
      ...element.styles,
      shapeType: shapeType,
    };

    // Apply shape-specific styles but preserve existing corner radius for compatible shapes
    switch (shapeType) {
      case "rectangle":
        updatedStyles.clipPath = "none";
        break;

      case "rounded-rectangle":
        // Keep existing border radius or set default
        if (
          !updatedStyles.borderRadius &&
          !updatedStyles.borderTopLeftRadius &&
          !updatedStyles.borderTopRightRadius &&
          !updatedStyles.borderBottomRightRadius &&
          !updatedStyles.borderBottomLeftRadius
        ) {
          updatedStyles.borderRadius = "12px";
        }
        updatedStyles.clipPath = "none";
        break;

      case "circle":
      case "oval":
        // Force 50% for perfect circles
        updatedStyles.borderRadius = "50%";
        updatedStyles.clipPath = "none";
        // Clear per-corner radius as they don't apply to circles
        delete updatedStyles.borderTopLeftRadius;
        delete updatedStyles.borderTopRightRadius;
        delete updatedStyles.borderBottomRightRadius;
        delete updatedStyles.borderBottomLeftRadius;
        break;

      case "trapezoid":
        updatedStyles.borderRadius = "0px";
        updatedStyles.clipPath = "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)";
        // Clear per-corner radius as they don't apply to clipped shapes
        delete updatedStyles.borderTopLeftRadius;
        delete updatedStyles.borderTopRightRadius;
        delete updatedStyles.borderBottomRightRadius;
        delete updatedStyles.borderBottomLeftRadius;
        break;

      case "star":
        updatedStyles.borderRadius = "0px";
        updatedStyles.clipPath =
          "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
        // Clear per-corner radius as they don't apply to clipped shapes
        delete updatedStyles.borderTopLeftRadius;
        delete updatedStyles.borderTopRightRadius;
        delete updatedStyles.borderBottomRightRadius;
        delete updatedStyles.borderBottomLeftRadius;
        break;

      default:
        updatedStyles.borderRadius = "0px";
        updatedStyles.clipPath = "none";
    }

    updateElement(element.id, { styles: updatedStyles });
  };

  // Handle layer changes (z-index)
  const handleLayerChange = (direction) => {
    if (direction === "front") {
      updateStyle("zIndex", 1000);
    } else if (direction === "back") {
      updateStyle("zIndex", 1);
    }
  };

  // Handle URL change
  const handleURLChange = (e) => {
    updateProperty("content", e.target.value);
  };

  // Handle border changes
  const handleBorderChange = (key, value) => {
    const updatedStyles = {
      ...element.styles,
      [key]: value,
    };

    // Ensure border style is always set to 'solid' when border is active
    if (key === "borderWidth" && parseInt(value) > 0) {
      updatedStyles.borderStyle = updatedStyles.borderStyle || "solid";
      updatedStyles.borderColor = updatedStyles.borderColor || "#000000";
    }

    // If the color changes and a width is not set, default it to 1px
    if (key === "borderColor" && !updatedStyles.borderWidth) {
      updatedStyles.borderWidth = "1px";
      updatedStyles.borderStyle = updatedStyles.borderStyle || "solid";
    }

    updateElement(element.id, { styles: updatedStyles });
  };

  return (
    <Card className="shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-gray-100/60 rounded-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-cyan-50 via-blue-50/80 to-cyan-50 border-b border-gray-200/40 backdrop-blur-sm">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
          Image Properties
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          Upload images, customize appearance, and control{" "}
          <Badge variant="secondary" className="text-xs">
            visual properties
          </Badge>{" "}
          for your image elements.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <Accordion type="multiple" defaultValue={["source"]} className="w-full">
          {/* Image Source Section */}
          <ImageSourceSection
            element={element}
            isImagePresent={isImagePresent}
            fileInputRef={fileInputRef}
            onFileChange={handleFileChange}
            onURLChange={handleURLChange}
            onUploadClick={triggerFileInput}
          />

          {/* Image Shape Section */}
          <ImageShapeSection
            element={element}
            onShapeChange={handleShapeChange}
          />

          {/* Dimensions & Layout Section */}
          <ImageDimensionsSection
            element={element}
            onStyleChange={updateStyle}
          />

          {/* Styling Section */}
          <ImageStylingSection
            element={element}
            onStyleChange={handleBorderChange}
          />

          {/* Layering Section */}
          <LayeringSection onLayerChange={handleLayerChange} />
        </Accordion>

        {/* Delete Button */}
        <DeleteButton onDelete={deleteElement} elementId={element.id} />
      </CardContent>
    </Card>
  );
}
