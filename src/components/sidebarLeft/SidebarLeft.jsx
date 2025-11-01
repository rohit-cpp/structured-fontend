import React from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import ElementTypeGrid from "./ElementTypeGrid";
import PropertiesPanelRouter from "./PropertiesPanelRouter";

/**
 * Left Sidebar Component
 * Refactored with clean architecture
 */
export default function SidebarLeft({
  addElement,
  selectedElement,
  updateElement,
  updateElementStyle,
  deleteElement,
  handleImageUpload,
}) {
  return (
    <div className="w-80 bg-white border-r flex flex-col h-full">
      <div className="p-4">
        <ElementTypeGrid onAddElement={addElement} />
      </div>

      <Separator />

      {/* Properties Panel */}
      <ScrollArea className="flex-1 p-4">
        <PropertiesPanelRouter
          selectedElement={selectedElement}
          updateElement={updateElement}
          updateElementStyle={updateElementStyle}
          deleteElement={deleteElement}
          handleImageUpload={handleImageUpload}
        />
      </ScrollArea>
    </div>
  );
}
