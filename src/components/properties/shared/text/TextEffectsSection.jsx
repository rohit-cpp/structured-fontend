import React from "react";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../ui/accordion";
import { Type } from "lucide-react";
import TextShadowControls from "./TextShadowControls";
import { parsePixelValue } from "../../../../utils/styleUtils";

/**
 * Text effects section component
 */
const TextEffectsSection = ({ element, onStyleChange }) => {
  return (
    <AccordionItem value="text-effects" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-emerald-50/50 hover:bg-emerald-50 border-b">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-emerald-600" />
          <span className="font-medium">Text Effects</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Font Style Toggles */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Font Style</Label>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() =>
                  onStyleChange(
                    "fontWeight",
                    element.styles?.fontWeight === "700" ? "400" : "700"
                  )
                }
                className={`px-3 py-2 text-sm font-bold rounded border transition-colors ${
                  element.styles?.fontWeight === "700"
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                }`}
              >
                B
              </button>

              <button
                onClick={() =>
                  onStyleChange(
                    "fontStyle",
                    element.styles?.fontStyle === "italic" ? "normal" : "italic"
                  )
                }
                className={`px-3 py-2 text-sm italic rounded border transition-colors ${
                  element.styles?.fontStyle === "italic"
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                }`}
              >
                I
              </button>

              <button
                onClick={() =>
                  onStyleChange(
                    "textDecoration",
                    element.styles?.textDecoration === "underline"
                      ? "none"
                      : "underline"
                  )
                }
                className={`px-3 py-2 text-sm underline rounded border transition-colors ${
                  element.styles?.textDecoration === "underline"
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                }`}
              >
                U
              </button>
            </div>
          </div>

          {/* Text Shadow */}
          <TextShadowControls element={element} onStyleChange={onStyleChange} />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default TextEffectsSection;
