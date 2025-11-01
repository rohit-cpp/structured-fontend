import React from "react";
import BackgroundColorControl from "./BackgroundColorControl";
import MaxWidthControl from "./MaxWidthControl";

/**
 * Global settings section component
 */
const GlobalSettingsSection = ({ globalSettings, onSettingChange }) => {
  return (
    <div className="space-y-4">
      <BackgroundColorControl
        value={globalSettings.backgroundColor}
        onChange={(value) => onSettingChange("backgroundColor", value)}
      />

      <MaxWidthControl
        value={globalSettings.maxWidth}
        onChange={(value) => onSettingChange("maxWidth", value)}
      />
    </div>
  );
};

export default GlobalSettingsSection;
