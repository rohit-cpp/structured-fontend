import { useCallback } from "react";

/**
 * Custom hook for global settings management
 */
export const useGlobalSettings = (globalSettings, setGlobalSettings) => {
  const updateSetting = useCallback(
    (key, value) => {
      setGlobalSettings({
        ...globalSettings,
        [key]: value,
      });
    },
    [globalSettings, setGlobalSettings]
  );

  const updateMultipleSettings = useCallback(
    (updates) => {
      setGlobalSettings({
        ...globalSettings,
        ...updates,
      });
    },
    [globalSettings, setGlobalSettings]
  );

  const resetToDefaults = useCallback(
    (defaults) => {
      setGlobalSettings(defaults);
    },
    [setGlobalSettings]
  );

  return {
    updateSetting,
    updateMultipleSettings,
    resetToDefaults,
  };
};

export default useGlobalSettings;
