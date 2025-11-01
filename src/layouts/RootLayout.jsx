import React from "react";
import { Outlet } from "react-router-dom";
import AppNav from "../components/navigation/AppNav";

/**
 * Root Layout Component
 * Wraps all pages with common layout elements
 */
const RootLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <AppNav />

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
