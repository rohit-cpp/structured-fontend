import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent } from "../../ui/card";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Move } from "lucide-react";
import { SPACING_SIDES } from "../../../constants/propertyPanelConstants";
import { parsePixelValue } from "../../../utils/styleUtils";

/**
 * Reusable Spacing Section for Properties
 */
const SpacingSection = ({ element, onStyleChange }) => {
  return (
    <AccordionItem value="spacing" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-green-50/50 hover:bg-green-50 border-b">
        <div className="flex items-center gap-2">
          <Move className="w-4 h-4 text-green-600" />
          <span className="font-medium">Spacing</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-6 pt-2">
          {/* Padding */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-medium">Padding</Label>
              <Badge variant="outline" className="text-xs">
                px
              </Badge>
            </div>
            <Card className="bg-slate-50 border-dashed">
              <CardContent className="p-3">
                <div className="grid grid-cols-2 gap-3">
                  {SPACING_SIDES.map((side) => {
                    const key = `padding${side}`;
                    return (
                      <div key={key} className="space-y-1">
                        <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                          {side}
                        </Label>
                        <Input
                          type="number"
                          value={parsePixelValue(element.styles?.[key], 0)}
                          onChange={(e) =>
                            onStyleChange(key, `${e.target.value}px`)
                          }
                          className="h-8 text-sm"
                        />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Margin */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-medium">Margin</Label>
              <Badge variant="outline" className="text-xs">
                px
              </Badge>
            </div>
            <Card className="bg-slate-50 border-dashed">
              <CardContent className="p-3">
                <div className="grid grid-cols-2 gap-3">
                  {SPACING_SIDES.map((side) => {
                    const key = `margin${side}`;
                    return (
                      <div key={key} className="space-y-1">
                        <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                          {side}
                        </Label>
                        <Input
                          type="number"
                          value={parsePixelValue(element.styles?.[key], 0)}
                          onChange={(e) =>
                            onStyleChange(key, `${e.target.value}px`)
                          }
                          className="h-8 text-sm"
                        />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default SpacingSection;
