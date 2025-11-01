import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";
import { Card, CardContent } from "../../../ui/card";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Padding controls component
 */
const PaddingControls = ({ styles, onChange }) => {
  const sides = ["Top", "Right", "Bottom", "Left"];

  return (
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
            {sides.map((side) => {
              const key = `padding${side}`;
              return (
                <div key={key} className="space-y-1">
                  <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                    {side}
                  </Label>
                  <Input
                    type="number"
                    value={parsePixelValue(styles?.[key], 0)}
                    onChange={(e) => onChange(key, Number(e.target.value))}
                    className="h-8 text-sm"
                  />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaddingControls;
