import React from "react";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

/**
 * Text content editor for text-based elements
 */
const TextContentEditor = ({ element, onUpdate }) => {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-gray-700">Content</Label>
      <Textarea
        value={element.content || ""}
        onChange={(e) => onUpdate(element.id, { content: e.target.value })}
        placeholder="Enter your content..."
        rows={3}
        className="w-full resize-none border-gray-300 focus:border-blue-500 focus:ring-blue-500"
      />
    </div>
  );
};

export default TextContentEditor;
