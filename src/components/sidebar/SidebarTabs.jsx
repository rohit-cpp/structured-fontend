import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Blocks, LayoutTemplate, Settings } from "lucide-react";
import ElementsTab from "./tabs/ElementsTab";
import SectionsTab from "./tabs/SectionsTab";
import SettingsTab from "./tabs/SettingsTab";

/**
 * Sidebar tabs navigation and content
 */
const SidebarTabs = React.forwardRef(
  (
    {
      activeTab,
      setActiveTab,
      selectedElement,
      updateElement,
      updateElementStyle,
      deleteElement,
      handleImageUpload,
      globalSettings,
      setGlobalSettings,
      elementCount,
    },
    ref
  ) => {
    return (
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="h-full flex flex-col"
      >
        {/* Tab List */}
        <TabsList className="grid w-full h-22 z-10 grid-cols-3 bg-gradient-to-r from-[#fbd3ec] to-[#dcd2ff] border-b-2 border-[#f3c7ff] flex-shrink-0 p-1">
          <TabsTrigger
            value="elements"
            className="flex flex-col items-center gap-1 py-3 text-[#f51398] hover:bg-gradient-to-br hover:from-pink-100 hover:to-pink-200/70 data-[state=active]:bg-white data-[state=active]:text-[#f51398] data-[state=active]:shadow-lg data-[state=active]:border-2 data-[state=active]:border-[#f51398] rounded-lg transition-all duration-300"
          >
            <Blocks size={20} />
            <span className="text-xs font-semibold">Elements</span>
          </TabsTrigger>
          <TabsTrigger
            value="sections"
            className="flex flex-col items-center gap-1 py-3 text-[#c40cd8] hover:bg-gradient-to-br hover:from-purple-100 hover:to-purple-200/70 data-[state=active]:bg-white data-[state=active]:text-[#c40cd8] data-[state=active]:shadow-lg data-[state=active]:border-2 data-[state=active]:border-[#c40cd8] rounded-lg transition-all duration-300"
          >
            <LayoutTemplate size={20} />
            <span className="text-xs font-semibold">Sections</span>
          </TabsTrigger>
          <TabsTrigger
            value="settings"
            className="flex flex-col items-center gap-1 py-3 text-[#2001fd] hover:bg-gradient-to-br hover:from-blue-100 hover:to-blue-200/70 data-[state=active]:bg-white data-[state=active]:text-[#2001fd] data-[state=active]:shadow-lg data-[state=active]:border-2 data-[state=active]:border-[#2001fd] rounded-lg transition-all duration-300"
          >
            <Settings size={20} />
            <span className="text-xs font-semibold">Settings</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          <TabsContent
            value="elements"
            className="h-full m-0 bg-gradient-to-b from-blue-50/30 to-indigo-50/30"
          >
            <ElementsTab
              ref={ref}
              selectedElement={selectedElement}
              updateElement={updateElement}
              updateElementStyle={updateElementStyle}
              deleteElement={deleteElement}
              handleImageUpload={handleImageUpload}
            />
          </TabsContent>

          <TabsContent
            value="sections"
            className="h-full m-0 bg-gradient-to-b from-emerald-50/30 to-teal-50/30"
          >
            <SectionsTab />
          </TabsContent>

          <TabsContent
            value="settings"
            className="h-full m-0 bg-gradient-to-b from-orange-50/30 to-amber-50/30"
          >
            <SettingsTab
              globalSettings={globalSettings}
              setGlobalSettings={setGlobalSettings}
              elementCount={elementCount}
            />
          </TabsContent>
        </div>
      </Tabs>
    );
  }
);

SidebarTabs.displayName = "SidebarTabs";

export default SidebarTabs;
