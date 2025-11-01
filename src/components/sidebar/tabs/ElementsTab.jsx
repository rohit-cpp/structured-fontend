import React from "react";
import { ScrollArea } from "../../ui/scroll-area";
import ElementsList from "../elements/ElementsList";
import PropertiesPanel from "../elements/PropertiesPanel";

/**
 * Elements tab content
 */
const ElementsTab = React.forwardRef(
  (
    {
      selectedElement,
      updateElement,
      updateElementStyle,
      deleteElement,
      handleImageUpload,
    },
    ref
  ) => {
    return (
      <ScrollArea className="h-full">
        <div className="space-y-6 bg-gradient-to-l from-white to-white">
          {/* Elements List */}
          <ElementsList />

          {/* Properties Panel */}
          <PropertiesPanel
            ref={ref}
            selectedElement={selectedElement}
            updateElement={updateElement}
            updateElementStyle={updateElementStyle}
            deleteElement={deleteElement}
            handleImageUpload={handleImageUpload}
          />
        </div>
      </ScrollArea>
    );
  }
);

ElementsTab.displayName = "ElementsTab";

export default ElementsTab;
