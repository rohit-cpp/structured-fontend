import React from "react";
import { Label } from "../../ui/label";
import { Button } from "../../ui/button";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Layers } from "lucide-react";

/**
 * Layering section - z-index controls
 */
const LayeringSection = ({ onLayerChange }) => {
  return (
    <AccordionItem value="layering" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-green-50/50 hover:bg-green-50 border-b">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-green-600" />
          <span className="font-medium">Layering</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Z-Index Control</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => onLayerChange("front")}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <Layers className="w-3 h-3" />
                To Front
              </Button>
              <Button
                onClick={() => onLayerChange("back")}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <Layers className="w-3 h-3 rotate-180" />
                To Back
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Control which elements appear above or below others
            </p>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default LayeringSection;
