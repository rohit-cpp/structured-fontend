import { useRef, useEffect } from "react";

/**
 * Custom hook for image upload functionality
 */
export const useImageUpload = (element, handleImageUpload) => {
  const fileInputRef = useRef(null);

  // Check if image is present
  const isImagePresent = element?.content?.startsWith("data:image");

  // Trigger file input
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Handle file change
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && element?.id) {
      handleImageUpload(element.id, file);
    }
  };

  // Listen for custom event to open file picker (from canvas double-click)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handler = (ev) => {
      // Optionally check identity: if (ev.detail?.id !== element.id) return;
      triggerFileInput();
    };

    window.addEventListener("open-image-upload", handler);
    return () => window.removeEventListener("open-image-upload", handler);
  }, [element?.id]);

  return {
    fileInputRef,
    isImagePresent,
    triggerFileInput,
    handleFileChange,
  };
};

export default useImageUpload;
