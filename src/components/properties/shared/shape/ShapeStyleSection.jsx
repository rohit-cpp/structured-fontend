import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Palette, LayoutGrid } from "lucide-react";
import FillControls from "./FillControls";
import BorderControls from "./BorderControls";

/**
 * Shape style section component
 */
const ShapeStyleSection = ({
  element,
  onStyleChange,
  onColorChange,
  onGradientChange,
}) => {
  return (
    <div className="space-y-4">
      {/* Fill */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Fill
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <FillControls
            styles={element.styles}
            onFillTypeChange={(value) => onStyleChange("fillType", value)}
            onColorChange={onColorChange}
            onGradientChange={onGradientChange}
          />
        </CardContent>
      </Card>

      {/* Border */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <LayoutGrid className="w-4 h-4" />
            Border
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <BorderControls
            styles={element.styles}
            onStyleChange={onStyleChange}
            onColorChange={onColorChange}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default ShapeStyleSection;
