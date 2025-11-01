import React, { useRef } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Upload, Link as LinkIcon, Image as ImageIcon } from "lucide-react";
import { Separator } from "../ui/separator";

/**
 * Image content editor with URL and file upload options
 */
const ImageContentEditor = ({ element, onUpdate, onImageUpload }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageUpload(element.id, file);
    }
  };

  const handleUrlChange = (e) => {
    onUpdate(element.id, { content: e.target.value });
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Check if current content is a data URL (uploaded file)
  const isDataUrl = element.content?.startsWith("data:");
  const displayUrl = isDataUrl ? "" : element.content || "";

  return (
    <div className="space-y-4">
      <Label className="text-sm font-medium text-gray-700">Image Source</Label>

      {/* URL Input */}
      <Card className="border-blue-200 bg-blue-50/30">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-blue-600" />
            <Label className="text-xs font-semibold text-blue-900">
              Image URL
            </Label>
          </div>
          <Input
            type="url"
            value={displayUrl}
            onChange={handleUrlChange}
            placeholder="https://example.com/image.jpg"
            className="w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500"
          />
        </CardContent>
      </Card>

      {/* Separator */}
      <div className="flex items-center gap-2">
        <Separator className="flex-1" />
        <span className="text-xs text-gray-500 font-medium">OR</span>
        <Separator className="flex-1" />
      </div>

      {/* File Upload */}
      <Card className="border-purple-200 bg-purple-50/30">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-purple-600" />
            <Label className="text-xs font-semibold text-purple-900">
              Upload Image
            </Label>
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Upload button */}
          <Button
            type="button"
            onClick={triggerFileInput}
            variant="outline"
            className="w-full border-purple-300 hover:bg-purple-100 hover:border-purple-400 text-purple-700"
          >
            <ImageIcon className="w-4 h-4 mr-2" />
            Choose File
          </Button>

          {/* Show current file status */}
          {isDataUrl && (
            <p className="text-xs text-green-600 font-medium flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Image uploaded successfully
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ImageContentEditor;
