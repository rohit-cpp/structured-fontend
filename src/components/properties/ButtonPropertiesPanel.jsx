import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Accordion } from "../ui/accordion";
import { Badge } from "../ui/badge";

// Hooks
import { useElementUpdate } from "../../hooks/useElementUpdate";

// Shared Components
import ContentSection from "./shared/ContentSection";
import StylingSection from "./shared/StylingSection";
import SpacingSection from "./shared/SpacingSection";
import DeleteButton from "./shared/DeleteButton";

/**
 * Button Properties Panel Component
 * Integrated with existing architecture
 */
export default function ButtonPropertiesPanel({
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
      <CardHeader className="bg-gradient-to-br from-blue-50 via-indigo-50/80 to-blue-50 border-b border-gray-200/40 backdrop-blur-sm">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          Button Properties
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          Links fully functional in the{" "}
          <Badge variant="secondary" className="text-xs">
            Preview
          </Badge>{" "}
          and{" "}
          <Badge variant="secondary" className="text-xs">
            Export
          </Badge>{" "}
          views!
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <Accordion
          type="multiple"
          defaultValue={["content"]}
          className="w-full"
        >
          {/* Content Section */}
          <ContentSection element={element} onUpdate={updateProperty} />

          {/* Styling Section */}
          <StylingSection element={element} onStyleChange={updateStyle} />

          {/* Spacing Section */}
          <SpacingSection element={element} onStyleChange={updateStyle} />
        </Accordion>

        {/* Delete Button */}
        <DeleteButton onDelete={deleteElement} elementId={element.id} />
      </CardContent>
    </Card>
  );
}
