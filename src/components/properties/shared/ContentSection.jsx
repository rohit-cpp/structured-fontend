import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Type } from "lucide-react";

/**
 * Reusable Content Section for Button Properties
 */
const ContentSection = ({ element, onUpdate }) => {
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
          <div className="space-y-2">
            <Label className="text-sm font-medium">Button Text</Label>
            <Input
              value={element.content || ""}
              onChange={(e) => onUpdate("content", e.target.value)}
              placeholder="Enter button text..."
              className="transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Link URL</Label>
            <Input
              type="url"
              value={element.link || ""}
              onChange={(e) => onUpdate("link", e.target.value)}
              placeholder="https://example.com"
              className="transition-all duration-200"
            />
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default ContentSection;
