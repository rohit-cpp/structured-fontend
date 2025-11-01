import React from "react";
import { Routes, Route } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import {
  EditorPage,
  TemplatesPage,
  SavedTemplatesPage,
  NotFoundPage,
} from "../pages";

/**
 * Application Routes Component
 */
const AppRoutes = () => {
  return (
    <Routes>
      {/* Root Layout wraps all routes */}
      <Route path="/" element={<RootLayout />}>
        {/* Editor - Home Page */}
        <Route index element={<EditorPage />} />

        {/* Template Gallery */}
        <Route path="templates" element={<TemplatesPage />} />

        {/* Saved Templates */}
        <Route path="saved" element={<SavedTemplatesPage />} />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
