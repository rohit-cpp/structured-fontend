import { useCallback } from "react";

/**
 * Custom hook for social icons management
 */
export const useSocialIcons = (element, updateElement) => {
  const icons = element.icons || [];

  // Add a new platform
  const addPlatform = useCallback(() => {
    const newIcon = {
      id: Date.now(),
      platform: "facebook",
      url: "",
    };
    updateElement(element.id, {
      icons: [...icons, newIcon],
    });
  }, [element.id, icons, updateElement]);

  // Update platform field
  const updatePlatform = useCallback(
    (id, field, value) => {
      const updatedIcons = icons.map((icon) =>
        icon.id === id ? { ...icon, [field]: value } : icon
      );
      updateElement(element.id, { icons: updatedIcons });
    },
    [element.id, icons, updateElement]
  );

  // Remove a platform
  const removePlatform = useCallback(
    (id) => {
      updateElement(element.id, {
        icons: icons.filter((icon) => icon.id !== id),
      });
    },
    [element.id, icons, updateElement]
  );

  return {
    icons,
    addPlatform,
    updatePlatform,
    removePlatform,
  };
};

export default useSocialIcons;
