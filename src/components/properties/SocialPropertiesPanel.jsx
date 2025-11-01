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
import { useSocialIcons } from "../../hooks/useSocialIcons";

// Components
import SocialStylingSection from "./shared/social/SocialStylingSection";
import SocialPlatformsSection from "./shared/social/SocialPlatformsSection";
import DeleteButton from "./shared/DeleteButton";

/**
 * Social Properties Panel Component
 * Refactored with clean architecture
 */
export default function SocialPropertiesPanel({
  element,
  updateElement,
  deleteElement,
}) {
  // Guard clause
  if (!element) return null;

  // Custom hooks
  const { updateStyle } = useElementUpdate(element, updateElement);
  const { icons, addPlatform, updatePlatform, removePlatform } = useSocialIcons(
    element,
    updateElement
  );

  return (
    <Card className="shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-gray-100/60 rounded-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-pink-50 via-purple-50/80 to-pink-50 border-b border-gray-200/40 backdrop-blur-sm">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
          Social Links Properties
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          Links and social icons are fully functional in the{" "}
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
          defaultValue={["styling", "platforms"]}
          className="w-full"
        >
          {/* Styling Section */}
          <SocialStylingSection element={element} onStyleChange={updateStyle} />

          {/* Platforms Section */}
          <SocialPlatformsSection
            icons={icons}
            onAddPlatform={addPlatform}
            onUpdatePlatform={updatePlatform}
            onRemovePlatform={removePlatform}
          />
        </Accordion>

        {/* Delete Button */}
        <DeleteButton onDelete={deleteElement} elementId={element.id} />
      </CardContent>
    </Card>
  );
}
