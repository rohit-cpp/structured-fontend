import { useState } from "react";

/**
 * Custom hook for sidebar tab management
 */
export const useSidebarTab = (initialTab = "elements") => {
  const [activeTab, setActiveTab] = useState(initialTab);

  const switchToElementsTab = () => {
    setActiveTab("elements");
  };

  const switchToSectionsTab = () => {
    setActiveTab("sections");
  };

  const switchToSettingsTab = () => {
    setActiveTab("settings");
  };

  return {
    activeTab,
    setActiveTab,
    switchToElementsTab,
    switchToSectionsTab,
    switchToSettingsTab,
  };
};

export default useSidebarTab;
