import React from "react";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import { Trash2 } from "lucide-react";

/**
 * Reusable Delete Button for Property Panels
 */
const DeleteButton = ({ onDelete, elementId }) => {
  return (
    <>
      <Separator />
      <div className="p-4">
        <Button
          onClick={() => onDelete(elementId)}
          variant="destructive"
          className="w-full gap-2 font-medium"
          size="sm"
        >
          <Trash2 className="w-4 h-4" />
          Delete Element
        </Button>
      </div>
    </>
  );
};

export default DeleteButton;
