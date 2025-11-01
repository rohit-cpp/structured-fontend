import { useCallback } from "react";
import { parseDropData } from "../utils/canvasUtils";
import {
  handleSingleElementDrop,
  handleSectionDrop,
} from "../utils/dropHandlers";

/**
 * Custom hook for handling canvas drop events
 */
export const useCanvasDrop = (canvasRef, globalSettings, addElement) => {
  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();

      const canvasEl = canvasRef?.current;
      const canvasRect = canvasEl?.getBoundingClientRect();
      if (!canvasRect) return;

      const position = {
        x: e.clientX - canvasRect.left,
        y: e.clientY - canvasRect.top,
      };

      const { type, sectionDropType } = parseDropData(e.dataTransfer);

      // Handle single element drop
      if (type) {
        handleSingleElementDrop(
          type,
          position,
          canvasRect,
          globalSettings,
          addElement
        );
        return;
      }

      // Handle section drop
      if (sectionDropType) {
        handleSectionDrop(
          sectionDropType,
          position,
          canvasRect,
          globalSettings,
          addElement
        );
        return;
      }
    },
    [canvasRef, globalSettings, addElement]
  );

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  return { handleDrop, handleDragOver };
};

export default useCanvasDrop;
