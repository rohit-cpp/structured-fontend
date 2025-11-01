import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Move } from "lucide-react";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Shape layout section - position, size, margins, padding
 */
const ShapeLayoutSection = ({ element, onStyleChange }) => {
  const spacingFields = [
    { key: "marginTop", label: "Top" },
    { key: "marginRight", label: "Right" },
    { key: "marginBottom", label: "Bottom" },
    { key: "marginLeft", label: "Left" },
  ];

  const paddingFields = [
    { key: "paddingTop", label: "Top" },
    { key: "paddingRight", label: "Right" },
    { key: "paddingBottom", label: "Bottom" },
    { key: "paddingLeft", label: "Left" },
  ];

  return (
    <div className="space-y-4">
      {/* Position & Size */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Move className="w-4 h-4" />
            Position & Size
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs text-gray-600">Width</Label>
              <Input
                type="number"
                value={parsePixelValue(element.styles?.width, 200)}
                onChange={(e) => onStyleChange("width", `${e.target.value}px`)}
                className="h-8 text-xs"
                min="10"
              />
            </div>
            <div>
              <Label className="text-xs text-gray-600">Height</Label>
              <Input
                type="number"
                value={parsePixelValue(element.styles?.height, 200)}
                onChange={(e) => onStyleChange("height", `${e.target.value}px`)}
                className="h-8 text-xs"
                min="10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Margin */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Margin
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {spacingFields.map(({ key, label }) => (
              <div key={key}>
                <Label className="text-xs text-gray-600">{label}</Label>
                <Input
                  type="number"
                  value={parsePixelValue(element.styles?.[key], 0)}
                  onChange={(e) => onStyleChange(key, `${e.target.value}px`)}
                  className="h-8 text-xs"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Padding */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Padding
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {paddingFields.map(({ key, label }) => (
              <div key={key}>
                <Label className="text-xs text-gray-600">{label}</Label>
                <Input
                  type="number"
                  value={parsePixelValue(element.styles?.[key], 0)}
                  onChange={(e) => onStyleChange(key, `${e.target.value}px`)}
                  className="h-8 text-xs"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShapeLayoutSection;
