import React from "react";
import { Mail } from "lucide-react";

/**
 * Empty state shown when no elements exist
 */
const EmptyCanvasState = () => {
  return (
    <div className="text-center py-12 text-gray-500">
      <Mail className="w-12 h-12 mx-auto mb-4" />
      <p>Add elements from the sidebar to start building your newsletter</p>
      <p className="text-sm mt-2">
        Try dragging individual elements or pre-built sections
      </p>
    </div>
  );
};

export default EmptyCanvasState;
