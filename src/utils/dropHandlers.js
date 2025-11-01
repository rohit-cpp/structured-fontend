/**
 * Drop handling logic
 */

import { SECTION_TEMPLATES } from "../constants/sectionTemplates";
import { DROP_DEFAULTS } from "../constants/canvasConstants";
import { calculateClampedPosition } from "./canvasUtils";

/**
 * Handle single element drop
 */
export const handleSingleElementDrop = (
  type,
  position,
  canvasRect,
  globalSettings,
  addElement
) => {
  const clampedPosition = calculateClampedPosition(
    position.x,
    position.y,
    canvasRect,
    globalSettings
  );

  addElement(type, clampedPosition);
};

/**
 * Handle section drop with multiple elements
 */
export const handleSectionDrop = (
  sectionType,
  position,
  canvasRect,
  globalSettings,
  addElement
) => {
  const elementsToAdd = SECTION_TEMPLATES[sectionType] || [
    { type: "text", content: "Sample content." },
  ];

  let yOffset = position.y;
  const spacing = DROP_DEFAULTS.elementSpacing;

  elementsToAdd.forEach((elementData) => {
    const clampedPosition = calculateClampedPosition(
      position.x,
      yOffset,
      canvasRect,
      globalSettings
    );

    const elementOptions = {
      ...clampedPosition,
      content: elementData.content,
    };

    // Add optional properties
    if (elementData.icons) {
      elementOptions.icons = elementData.icons;
    }
    if (elementData.link) {
      elementOptions.link = elementData.link;
    }

    addElement(elementData.type, elementOptions);

    yOffset += spacing;
  });
};
