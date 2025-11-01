import React from "react";

/**
 * Individual template card component
 */
const TemplateCard = ({
  template,
  onEdit,
  onSend,
  onDuplicate,
  onDelete,
  isDeleting,
  isDuplicating,
}) => {
  return (
    <div className="group bg-white rounded-2xl border-2 border-black shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden">
      {/* Template Preview Image */}
      <div className="relative h-80 bg-gray-100 rounded-lg overflow-hidden group border-2 border-black shadow-inner">
        {template.previewImageUrl ? (
          <div className="w-full flex justify-center items-start overflow-hidden group-hover:overflow-y-auto scrollbar-hide">
            <img
              src={template.previewImageUrl}
              alt={template.name}
              className="w-[600px] object-contain pointer-events-none"
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg
              className="w-16 h-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Template Info */}
      <div className="p-5 space-y-3">
        <h3
          className="text-base font-extrabold truncate 
          bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] 
          bg-clip-text text-transparent"
        >
          {template.name || "Untitled Template"}
        </h3>

        <p className="text-xs font-medium text-gray-500">
          {template.updatedAt
            ? new Date(template.updatedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })
            : "No date"}
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          {/* Edit */}
          <button
            onClick={() => onEdit(template)}
            className="px-2 py-2 text-xs font-bold text-white rounded-lg
              bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd]
              hover:brightness-110 hover:scale-[1.05] shadow-md transition-all"
          >
            Edit
          </button>

          {/* Send */}
          <button
            onClick={() => onSend(template)}
            className="px-2 py-2 text-xs font-bold text-white rounded-lg
              bg-gradient-to-r from-indigo-500 to-blue-600
              hover:brightness-110 hover:scale-[1.05] shadow-md transition-all"
          >
            Send
          </button>

          {/* Duplicate */}
          <button
            onClick={() => onDuplicate(template)}
            disabled={isDuplicating}
            className="px-2 py-2 text-xs font-bold text-white rounded-lg
              bg-gradient-to-r from-blue-500 to-blue-700
              hover:brightness-110 hover:scale-[1.05] shadow-md transition-all
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isDuplicating ? "..." : "Duplicate"}
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(template._id, template.name)}
            disabled={isDeleting}
            className="px-2 py-2 text-xs font-bold text-white rounded-lg
              bg-gradient-to-r from-red-500 to-red-700
              hover:brightness-110 hover:scale-[1.05] shadow-md transition-all
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isDeleting ? "..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
