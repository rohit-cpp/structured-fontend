import React from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { ImageIcon, Upload, Link } from "lucide-react";

/**
 * Image source section - upload and URL input
 */
const ImageSourceSection = ({
  element,
  isImagePresent,
  fileInputRef,
  onFileChange,
  onURLChange,
  onUploadClick,
}) => {
  return (
    <AccordionItem value="source" className="border-0">
      <AccordionTrigger className="px-4 py-3 bg-cyan-50/50 hover:bg-cyan-50 border-b">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-cyan-600" />
          <span className="font-medium">Image Source</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4 pt-2">
          {/* Image Preview */}
          {isImagePresent && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Current Image</Label>
              <div className="relative">
                <img
                  src={element.content}
                  alt="Current"
                  className="w-full max-h-32 object-contain rounded-md border"
                />
              </div>
            </div>
          )}

          {/* Upload Button */}
          <div className="space-y-2">
            <Button
              type="button"
              onClick={onUploadClick}
              variant="outline"
              className="w-full gap-2"
            >
              <Upload className="w-4 h-4" />
              {isImagePresent ? "Change Image" : "Upload Image"}
            </Button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={onFileChange}
            />
          </div>

          {/* Separator */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">OR</span>
            </div>
          </div>

          {/* URL Input */}
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Link className="w-3 h-3" />
              Image URL
            </Label>
            <Input
              type="url"
              value={element.content && !isImagePresent ? element.content : ""}
              onChange={onURLChange}
              placeholder="https://example.com/image.jpg"
              className="transition-all duration-200"
            />
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default ImageSourceSection;
