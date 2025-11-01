import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";

/**
 * Main Application Component
 * Clean, minimal, delegates routing to AppRoutes
 */
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
