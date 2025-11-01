import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Hooks
import { useTemplates } from "../../hooks/useTemplates";
import { useNotification } from "../../hooks/useNotification";

// Components
import Notification from "./Notification";
import SearchBar from "./SearchBar";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";
import EmptyState from "./EmptyState";
import TemplateGrid from "./TemplateGrid";

/**
 * Main Saved Templates Component
 */
export default function SavedTemplates() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Custom hooks
  const {
    templates,
    isLoading,
    error,
    deletingId,
    duplicatingId,
    fetchTemplates,
    deleteTemplate,
    duplicateTemplate,
    loadTemplateData,
  } = useTemplates();

  const { notification, showNotification } = useNotification();

  // Filter templates based on search
  const filteredTemplates = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    if (!term) return templates;

    return templates.filter((template) => {
      const name = (template.name || "").toLowerCase();
      const date = template.updatedAt
        ? new Date(template.updatedAt).toLocaleDateString().toLowerCase()
        : "";

      return name.includes(term) || date.includes(term);
    });
  }, [searchQuery, templates]);

  // Handle delete
  const handleDelete = async (templateId, templateName) => {
    try {
      const success = await deleteTemplate(templateId, templateName);
      if (success) {
        showNotification(`"${templateName}" deleted successfully`, "success");
      }
    } catch (err) {
      showNotification(`Failed to delete template: ${err.message}`, "error");
    }
  };

  // Handle duplicate
  const handleDuplicate = async (template) => {
    try {
      const result = await duplicateTemplate(template);
      showNotification(`Template duplicated as "${result.name}"`, "success");
    } catch (err) {
      showNotification(`Failed to duplicate template: ${err.message}`, "error");
    }
  };

  // Handle edit
  const handleEdit = async (template) => {
    try {
      const templateData = await loadTemplateData(template);
      navigate("/", {
        state: {
          template: templateData,
          action: "edit",
        },
      });
    } catch (err) {
      showNotification(`Failed to load template: ${err.message}`, "error");
    }
  };

  // Handle send
  const handleSend = async (template) => {
    try {
      const templateData = await loadTemplateData(template);
      navigate("/", {
        state: {
          template: templateData,
          action: "send",
        },
      });
    } catch (err) {
      showNotification(`Failed to load template: ${err.message}`, "error");
    }
  };

  // Render loading state
  if (isLoading) {
    return <LoadingState />;
  }

  // Render error state
  if (error) {
    return <ErrorState error={error} onRetry={fetchTemplates} />;
  }

  // Render main content
  return (
    <div className="min-h-screen">
      <div className="py-6 max-w-400 mx-auto">
        {/* Notification Toast */}
        <Notification notification={notification} />

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1
              className="text-4xl font-extrabold mt-10 mb-2 
                bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd]
                bg-clip-text text-transparent tracking-tight"
            >
              Saved Templates
            </h1>
            <p className="text-gray-600">
              {templates.length}{" "}
              {templates.length === 1 ? "template" : "templates"} saved
            </p>
          </div>
          <Link
            to="/"
            className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-l from-[#f51398] to-[#2001fd] text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Template
          </Link>
        </div>

        {/* Search Bar */}
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <EmptyState searchQuery={searchQuery} />
        )}

        {/* Templates Grid */}
        {filteredTemplates.length > 0 && (
          <TemplateGrid
            templates={filteredTemplates}
            deletingId={deletingId}
            duplicatingId={duplicatingId}
            onEdit={handleEdit}
            onSend={handleSend}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
