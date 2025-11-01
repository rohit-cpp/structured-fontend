import React from "react";
import TemplateCard from "./TemplateCard";

/**
 * Grid layout for templates
 */
const TemplateGrid = ({
  templates,
  deletingId,
  duplicatingId,
  onEdit,
  onSend,
  onDuplicate,
  onDelete,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {templates.map((template) => (
        <TemplateCard
          key={template._id}
          template={template}
          onEdit={onEdit}
          onSend={onSend}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
          isDeleting={deletingId === template._id}
          isDuplicating={duplicatingId === template._id}
        />
      ))}
    </div>
  );
};

export default TemplateGrid;
