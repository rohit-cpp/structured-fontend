import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Badge } from "../../ui/badge";
import { Card, CardContent } from "../../ui/card";
import { Switch } from "../../ui/switch";
import { Slider } from "../../ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Palette, RotateCw } from "lucide-react";
import {
  BORDER_STYLES,
  DEFAULT_SHADOW,
} from "../../../constants/imageShapeConstants";
import { parsePixelValue } from "../../../utils/styleUtils";
import {
  isCornerRadiusDisabled,
  getCornerRadiusValue,
  getCornerRadiusMessage,
} from "../../../utils/imageShapeUtils";

/**
 * Image styling section - borders, opacity, shadow, rotation
 */
const ImageStylingSection = ({ element, onStyleChange }) => {
  const shapeType = element.styles?.shapeType || "rectangle";
  const radiusDisabled = isCornerRadiusDisabled(shapeType);

  return (
    <AccordionItem value="styling" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-orange-50/50 hover:bg-orange-50 border-b">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-orange-600" />
          <span className="font-medium">Styling</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Border */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Border</Label>
            <Card className="bg-slate-50 border-dashed">
              <CardContent className="p-3 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                      Width
                    </Label>
                    <div className="flex gap-1 items-center">
                      <Input
                        type="number"
                        value={parsePixelValue(element.styles?.borderWidth, 0)}
                        onChange={(e) =>
                          onStyleChange("borderWidth", `${e.target.value}px`)
                        }
                        className="h-8 text-sm"
                      />
                      <Badge variant="outline" className="text-xs">
                        px
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                      Color
                    </Label>
                    <Input
                      type="color"
                      value={element.styles?.borderColor || "#000000"}
                      onChange={(e) =>
                        onStyleChange("borderColor", e.target.value)
                      }
                      className="h-8 w-full p-1 cursor-pointer"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                    Style
                  </Label>
                  <Select
                    value={element.styles?.borderStyle || "solid"}
                    onValueChange={(value) =>
                      onStyleChange("borderStyle", value)
                    }
                  >
                    <SelectTrigger className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {BORDER_STYLES.map((style) => (
                        <SelectItem key={style.value} value={style.value}>
                          {style.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Border Radius */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Corner Radius</Label>
            <div className="flex gap-1 items-center">
              <Input
                type="number"
                value={getCornerRadiusValue(element.styles, shapeType)}
                onChange={(e) =>
                  onStyleChange("borderRadius", `${e.target.value}px`)
                }
                className="text-sm"
                disabled={radiusDisabled}
              />
              <Badge variant="outline" className="text-xs">
                px
              </Badge>
            </div>
            {radiusDisabled && (
              <p className="text-xs text-muted-foreground">
                {getCornerRadiusMessage(shapeType)}
              </p>
            )}
          </div>

          {/* Opacity */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Opacity</Label>
              <Badge variant="outline" className="text-xs">
                {Math.round(
                  (element.styles?.opacity !== undefined
                    ? parseFloat(element.styles.opacity)
                    : 1) * 100
                )}
                %
              </Badge>
            </div>
            <Slider
              value={[
                element.styles?.opacity !== undefined
                  ? parseFloat(element.styles.opacity)
                  : 1,
              ]}
              onValueChange={(value) =>
                onStyleChange("opacity", value[0].toString())
              }
              max={1}
              min={0}
              step={0.05}
              className="w-full"
            />
          </div>

          {/* Shadow */}
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Drop Shadow</Label>
            <Switch
              checked={
                element.styles?.boxShadow && element.styles.boxShadow !== "none"
              }
              onCheckedChange={(checked) =>
                onStyleChange("boxShadow", checked ? DEFAULT_SHADOW : "none")
              }
            />
          </div>

          {/* Rotation */}
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2">
              <RotateCw className="w-3 h-3" />
              Rotation
            </Label>
            <div className="flex gap-1 items-center">
              <Input
                type="number"
                value={
                  parseInt(element.styles?.transform?.match(/-?\d+/)?.[0]) || 0
                }
                onChange={(e) =>
                  onStyleChange("transform", `rotate(${e.target.value}deg)`)
                }
                className="text-sm"
              />
              <Badge variant="outline" className="text-xs">
                deg
              </Badge>
            </div>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default ImageStylingSection;
