import React from "react";
import TextContentEditor from "./TextContentEditor";
import ImageContentEditor from "./ImageContentEditor";

/**
 * Content editor router - renders appropriate editor based on element type
 */
const ContentEditor = ({ element, onUpdate, onImageUpload }) => {
  // For image elements, show image-specific editor
  if (element.type === "image") {
    return (
      <ImageContentEditor
        element={element}
        onUpdate={onUpdate}
        onImageUpload={onImageUpload}
      />
    );
  }

  // For all other elements (text, header, button, etc.), show text editor
  return <TextContentEditor element={element} onUpdate={onUpdate} />;
};

export default ContentEditor;
