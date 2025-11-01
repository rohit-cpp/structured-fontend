import React from "react";
import ContentEditor from "./ContentEditor";

/**
 * Element Settings Component
 * Refactored with clean architecture and proper UI components
 */
export default function ElementSettings({
  element,
  updateElement,
  updateElementStyle,
  handleImageUpload,
}) {
  // Guard clause
  if (!element) return null;

  return (
    <div className="space-y-4">
      <ContentEditor
        element={element}
        onUpdate={updateElement}
        onImageUpload={handleImageUpload}
      />
    </div>
  );
}
