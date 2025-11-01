import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Accordion } from "../ui//accordion";
import { Badge } from "../ui/badge";

// Hooks
import { useElementUpdate } from "../../hooks/useElementUpdate";

// Shared Components
import DividerContentSection from "./shared/DividerContentSection";
import DividerStylingSection from "./shared/DividerStylingSection";
import MarginSection from "./shared/MarginSection";
import DeleteButton from "./shared/DeleteButton";

/**
 * Divider Properties Panel Component
 * Integrated with existing architecture
 */
export default function DividerPropertiesPanel({
  element,
  updateElement,
  deleteElement,
}) {
  // Guard clause
  if (!element) return null;

  // Use custom hook for element updates
  const { updateStyle, updateProperty } = useElementUpdate(
    element,
    updateElement
  );

  return (
    <Card className="shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-gray-100/60 rounded-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-gray-50 via-slate-50/80 to-gray-50 border-b border-gray-200/40 backdrop-blur-sm">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
          Divider Properties
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          Create visual separations with customizable{" "}
          <Badge variant="secondary" className="text-xs">
            dividers
          </Badge>{" "}
          and optional text content.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <Accordion
          type="multiple"
          defaultValue={["content"]}
          className="w-full"
        >
          {/* Content Section */}
          <DividerContentSection
            element={element}
            onUpdate={updateProperty}
            onStyleChange={updateStyle}
          />

          {/* Styling Section */}
          <DividerStylingSection
            element={element}
            onStyleChange={updateStyle}
          />

          {/* Spacing Section (Margin Only) */}
          <MarginSection element={element} onStyleChange={updateStyle} />
        </Accordion>

        {/* Delete Button */}
        <DeleteButton onDelete={deleteElement} elementId={element.id} />
      </CardContent>
    </Card>
  );
}
