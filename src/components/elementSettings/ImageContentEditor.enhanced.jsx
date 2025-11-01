import React, { useRef, useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import {
  Upload,
  Link as LinkIcon,
  Image as ImageIcon,
  CheckCircle2,
  X,
  FileImage,
} from "lucide-react";
import { Separator } from "../ui/separator";
import { Alert, AlertDescription } from "../ui/alert";

/**
 * Enhanced image content editor with preview and validation
 */
const ImageContentEditorEnhanced = ({ element, onUpdate, onImageUpload }) => {
  const fileInputRef = useRef(null);
  const [urlError, setUrlError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file");
        return;
      }

      setIsUploading(true);
      try {
        await onImageUpload(element.id, file);
      } catch (error) {
        alert("Failed to upload image");
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setUrlError("");

    // Basic URL validation
    if (url && !url.match(/^https?:\/\/.+/)) {
      setUrlError("Please enter a valid URL starting with http:// or https://");
    }

    onUpdate(element.id, { content: url });
  };

  const clearImage = () => {
    onUpdate(element.id, { content: "" });
    setUrlError("");
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Check if current content is a data URL (uploaded file)
  const isDataUrl = element.content?.startsWith("data:");
  const hasImage = element.content && element.content.length > 0;
  const displayUrl = isDataUrl ? "" : element.content || "";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium text-gray-700">
          Image Source
        </Label>
        {hasImage && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearImage}
            className="h-6 px-2 text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <X className="w-3 h-3 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Current Image Preview */}
      {hasImage && (
        <Card className="border-green-200 bg-green-50/30">
          <CardContent className="p-3">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-lg overflow-hidden border-2 border-green-300 bg-white flex-shrink-0">
                <img
                  src={element.content}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-xs font-semibold text-green-900">
                    Image Loaded
                  </span>
                </div>
                <p className="text-xs text-green-700 truncate">
                  {isDataUrl ? "Uploaded file" : displayUrl}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* URL Input */}
      <Card className="border-blue-200 bg-blue-50/30">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-blue-600" />
            <Label className="text-xs font-semibold text-blue-900">
              Image URL
            </Label>
            <Badge
              variant="outline"
              className="text-xs bg-blue-100 text-blue-700"
            >
              Method 1
            </Badge>
          </div>
          <Input
            type="url"
            value={displayUrl}
            onChange={handleUrlChange}
            placeholder="https://example.com/image.jpg"
            className={`w-full ${
              urlError
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : "border-blue-300 focus:border-blue-500 focus:ring-blue-500"
            }`}
          />
          {urlError && (
            <Alert variant="destructive" className="py-2">
              <AlertDescription className="text-xs">
                {urlError}
              </AlertDescription>
            </Alert>
          )}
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
            <Badge
              variant="outline"
              className="text-xs bg-purple-100 text-purple-700"
            >
              Method 2
            </Badge>
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            disabled={isUploading}
          />

          {/* Upload button */}
          <Button
            type="button"
            onClick={triggerFileInput}
            variant="outline"
            disabled={isUploading}
            className="w-full border-purple-300 hover:bg-purple-100 hover:border-purple-400 text-purple-700 disabled:opacity-50"
          >
            {isUploading ? (
              <>
                <div className="w-4 h-4 mr-2 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                Uploading...
              </>
            ) : (
              <>
                <ImageIcon className="w-4 h-4 mr-2" />
                Choose File
              </>
            )}
          </Button>

          {/* File info */}
          <div className="text-xs text-gray-600 space-y-1">
            <p className="flex items-center gap-1">
              <FileImage className="w-3 h-3" />
              Supported: JPG, PNG, GIF, WebP
            </p>
            <p>Max size: 5MB</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ImageContentEditorEnhanced;
