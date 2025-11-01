import React from "react";

/**
 * Hover wrapper with Tailwind classes for blue outline and tooltip
 */
const EditableWrapper = ({
  element,
  isEditable,
  tooltip,
  children,
  onDoubleClick,
}) => (
  <div
    data-element-id={element.id}
    tabIndex={isEditable ? 0 : -1}
    onDoubleClick={onDoubleClick}
    className={
      isEditable
        ? "relative outline-none group cursor-pointer"
        : "relative outline-none"
    }
  >
    {/* Blue outline and halo on hover */}
    <div className="pointer-events-none absolute -inset-0.5 rounded-md opacity-0 transition-opacity duration-150 group-hover:opacity-100 ring-2 ring-blue-500/80 ring-offset-2 ring-offset-blue-200/40" />
    {children}
    {isEditable && tooltip && (
      <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-gray-900/90 text-white text-[11px] leading-none px-2.5 py-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100 whitespace-nowrap">
        {tooltip}
      </span>
    )}
  </div>
);

export default EditableWrapper;
