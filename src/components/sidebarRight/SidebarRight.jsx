import React from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { Settings } from "lucide-react";
import { useGlobalSettings } from "../../hooks/useGlobalSettings";
import GlobalSettingsSection from "./GlobalSettingsSection";
import StatsSection from "./StatsSection";

/**
 * Right Sidebar Component
 * Refactored with clean architecture
 */
export default function SidebarRight({
  globalSettings,
  setGlobalSettings,
  elements,
}) {
  // Custom hook for settings management
  const { updateSetting } = useGlobalSettings(
    globalSettings,
    setGlobalSettings
  );

  return (
    <div className="w-80 bg-white border-l flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <h3 className="font-semibold text-sm text-gray-900">
            Global Settings
          </h3>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          {/* Global Settings */}
          <GlobalSettingsSection
            globalSettings={globalSettings}
            onSettingChange={updateSetting}
          />

          <Separator />

          {/* Statistics */}
          <StatsSection elements={elements} />
        </div>
      </ScrollArea>
    </div>
  );
}
