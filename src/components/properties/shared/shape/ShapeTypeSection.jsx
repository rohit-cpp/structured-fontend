import React from "react";
import { Label } from "../../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Square, Radius } from "lucide-react";
import { SHAPE_TYPES } from "../../../../constants/shapePropertiesConstants";
import CornerRadiusControls from "../CornerRadiusControls";

/**
 * Shape type section component
 */
const ShapeTypeSection = ({
  element,
  shapeType,
  onShapeChange,
  onStyleChange,
}) => {
  return (
    <div className="space-y-4">
      {/* Shape Type Selector */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Square className="w-4 h-4" />
            Shape Type
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Select value={shapeType} onValueChange={onShapeChange}>
            <SelectTrigger className="h-9 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SHAPE_TYPES.map((shape) => {
                const Icon = shape.icon;
                return (
                  <SelectItem key={shape.value} value={shape.value}>
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {shape.label}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Corner Radius for Rectangle Only */}
      {shapeType === "rectangle" && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Radius className="w-4 h-4" />
              Corner Radius
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CornerRadiusControls
              styles={element.styles}
              onChange={onStyleChange}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ShapeTypeSection;
