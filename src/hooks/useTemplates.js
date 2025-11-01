import { useState, useEffect, useMemo } from "react";
import { templateService, cloudinaryService } from "../api";

/**
 * Custom hook for managing templates
 */
export const useTemplates = () => {
  const [templates, setTemplates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [duplicatingId, setDuplicatingId] = useState(null);

  // Fetch all templates
  const fetchTemplates = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await templateService.getTemplatesByWorkId();

      // Backend already sorts by updatedAt DESC
      const sortedTemplates = (result.data || []).sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      );

      setTemplates(sortedTemplates);
    } catch (err) {
      setError(err.message || "Failed to fetch templates");
      console.error("Fetch Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete template
  const deleteTemplate = async (templateId, templateName) => {
    if (
      !window.confirm(
        `Are you sure you want to delete "${templateName}"? This action cannot be undone.`
      )
    ) {
      return false;
    }

    setDeletingId(templateId);
    try {
      await templateService.deleteTemplate(templateId);

      // Optimistically update UI
      setTemplates((prev) => prev.filter((t) => t._id !== templateId));

      return true;
    } catch (err) {
      console.error("Delete Error:", err);
      throw err;
    } finally {
      setDeletingId(null);
    }
  };

  // Duplicate template
  const duplicateTemplate = async (template) => {
    const newName = `${template.name || "Template"} (Copy)`;

    setDuplicatingId(template._id);
    try {
      // Fetch the full template data from Cloudinary
      const templateData = await cloudinaryService.fetchFromCloudinary(
        template.cloudinaryUrl
      );

      // Upload duplicated template data to Cloudinary
      const cloudinaryUrl = await cloudinaryService.uploadRawData(templateData);

      // Create the duplicate in backend
      const payload = {
        name: newName,
        cloudinaryUrl: cloudinaryUrl,
        previewImageUrl: template.previewImageUrl,
      };

      const result = await templateService.createTemplate(payload);

      // Add new template to list and re-sort
      setTemplates((prev) =>
        [result.data, ...prev].sort(
          (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
        )
      );

      return { success: true, name: newName };
    } catch (err) {
      console.error("Duplicate Error:", err);
      throw err;
    } finally {
      setDuplicatingId(null);
    }
  };

  // Load template data
  const loadTemplateData = async (template) => {
    try {
      const templateData = await cloudinaryService.fetchFromCloudinary(
        template.cloudinaryUrl
      );

      return {
        ...templateData,
        _id: template._id,
      };
    } catch (err) {
      console.error("Load Error:", err);
      throw err;
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  return {
    templates,
    isLoading,
    error,
    deletingId,
    duplicatingId,
    fetchTemplates,
    deleteTemplate,
    duplicateTemplate,
    loadTemplateData,
  };
};

export default useTemplates;
