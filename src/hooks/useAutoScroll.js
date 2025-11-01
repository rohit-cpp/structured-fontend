import { useEffect, useRef } from "react";

/**
 * Custom hook for auto-scrolling to element
 */
export const useAutoScroll = (selectedElement, switchToTab) => {
  const scrollTargetRef = useRef(null);
  const prevSelectedIdRef = useRef(null);

  useEffect(() => {
    if (selectedElement && selectedElement.id !== prevSelectedIdRef.current) {
      // Switch to elements tab
      if (switchToTab) {
        switchToTab();
      }

      // Scroll to properties section
      setTimeout(() => {
        scrollTargetRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);

      prevSelectedIdRef.current = selectedElement.id;
    }
  }, [selectedElement, switchToTab]);

  return scrollTargetRef;
};

export default useAutoScroll;
