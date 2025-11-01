import React from "react";
import { useSidebarTab } from "../../hooks/useSidebarTab";
import { useAutoScroll } from "../../hooks/useAutoScroll";
import SidebarTabs from "./SidebarTabs";

/**
 * Main Editor Sidebar Component
 * Refactored with clean architecture
 */
export default function EditorSidebar({
  globalSettings,
  setGlobalSettings,
  elements,
  addElement,
  selectedElement,
  updateElement,
  updateElementStyle,
  handleImageUpload,
  deleteElement,
}) {
  // Use custom hook for tab management
  const { activeTab, setActiveTab, switchToElementsTab } =
    useSidebarTab("elements");

  // Use custom hook for auto-scroll
  const propertiesRef = useAutoScroll(selectedElement, switchToElementsTab);

  return (
    <div className="h-full w-96 max-w-96 min-w-96 flex flex-col bg-gradient-to-br from-white via-gray-50/50 to-white border-r border-gray-200/60 shadow-[4px_0_24px_rgba(0,0,0,0.04)] backdrop-blur-sm">
      <SidebarTabs
        ref={propertiesRef}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedElement={selectedElement}
        updateElement={updateElement}
        updateElementStyle={updateElementStyle}
        deleteElement={deleteElement}
        handleImageUpload={handleImageUpload}
        globalSettings={globalSettings}
        setGlobalSettings={setGlobalSettings}
        elementCount={elements.length}
      />
    </div>
  );
}
