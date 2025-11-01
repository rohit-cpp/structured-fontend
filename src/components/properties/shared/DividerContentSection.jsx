import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Type } from "lucide-react";

/**
 * Divider-specific Content Section
 */
const DividerContentSection = ({ element, onUpdate, onStyleChange }) => {
  return (
    <AccordionItem value="content" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-blue-50/50 hover:bg-blue-50 border-b">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-blue-600" />
          <span className="font-medium">Content</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Divider Text */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Divider Text</Label>
            <Input
              value={element.content || ""}
              onChange={(e) => onUpdate("content", e.target.value)}
              placeholder="Optional text inside divider"
              className="transition-all duration-200"
            />
            <p className="text-xs text-muted-foreground">
              Leave empty for a simple line divider
            </p>
          </div>

          {/* Text Alignment */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Text Alignment</Label>
            <Select
              value={element.styles?.textAlign || "center"}
              onValueChange={(value) => onStyleChange("textAlign", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select alignment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="right">Right</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default DividerContentSection;
