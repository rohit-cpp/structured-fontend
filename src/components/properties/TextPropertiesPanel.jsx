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
import { Separator } from "../ui/separator";
import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";

// Hooks
import { useElementUpdate } from "../../hooks/useElementUpdate";

// Components
import TypographySection from "./shared/text/TypographySection";
import TextEffectsSection from "./shared/text/TextEffectsSection";
import ColorsSection from "./shared/text/ColorsSection";
import SpacingSection from "./shared/text/SpacingSection";
import DeleteButton from "./shared/DeleteButton";

/**
 * Text Properties Panel Component
 * Refactored with clean architecture
 */
export default function TextPropertiesPanel({
  element,
  updateElement,
  deleteElement,
}) {
  if (!element) return null;

  const { updateStyle } = useElementUpdate(element, updateElement);

  return (
    <Card className="shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-gray-100/60 rounded-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-emerald-50 via-teal-50/80 to-emerald-50 border-b border-gray-200/40 backdrop-blur-sm">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
          Text Properties
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          Customize typography, colors, and layout for your{" "}
          <Badge variant="secondary" className="text-xs">
            text content
          </Badge>{" "}
          elements.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <Accordion
          type="multiple"
          defaultValue={["typography"]}
          className="w-full"
        >
          {/* Typography */}
          <TypographySection element={element} onStyleChange={updateStyle} />

          {/* Text Effects */}
          <TextEffectsSection element={element} onStyleChange={updateStyle} />

          {/* Colors */}
          <ColorsSection element={element} onStyleChange={updateStyle} />

          {/* Spacing */}
          <SpacingSection element={element} onStyleChange={updateStyle} />
        </Accordion>

        {/* Delete Button */}
        <DeleteButton onDelete={deleteElement} elementId={element.id} />
      </CardContent>
    </Card>
  );
}
