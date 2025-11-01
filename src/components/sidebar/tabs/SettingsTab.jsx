import React from "react";
import { ScrollArea } from "../../ui/scroll-area";

import LayoutSettings from "../settings/LayoutSettings";
import Statistics from "../settings/Statistics";
import CanvasSettings from "../settings/CanvasSettings";

/**
 * Settings tab content
 */
const SettingsTab = ({ globalSettings, setGlobalSettings, elementCount }) => {
  return (
    <ScrollArea className="h-full">
      <div className="space-y-6 pb-6 px-4">
        <div className="pt-6" />
        <CanvasSettings
          globalSettings={globalSettings}
          setGlobalSettings={setGlobalSettings}
        />
        <LayoutSettings
          globalSettings={globalSettings}
          setGlobalSettings={setGlobalSettings}
        />
        <Statistics elementCount={elementCount} />
      </div>
    </ScrollArea>
  );
};

export default SettingsTab;
