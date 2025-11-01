import { Home, FileText, Save, Sparkles } from "lucide-react";

/**
 * Application route configuration
 */

export const ROUTES = {
  HOME: {
    path: "/",
    name: "Editor",
    title: "Newsletter Editor",
    icon: Home,
    showInNav: true,
  },
  TEMPLATES: {
    path: "/templates",
    name: "Templates",
    title: "Template Gallery",
    icon: Sparkles,
    showInNav: true,
  },
  SAVED: {
    path: "/saved",
    name: "Saved",
    title: "Saved Templates",
    icon: Save,
    showInNav: true,
  },
  NOT_FOUND: {
    path: "*",
    name: "404",
    title: "Page Not Found",
    showInNav: false,
  },
};

/**
 * Get navigation routes (only routes that should show in nav)
 */
export const getNavigationRoutes = () => {
  return Object.values(ROUTES).filter((route) => route.showInNav);
};

/**
 * Get route by path
 */
export const getRouteByPath = (path) => {
  return Object.values(ROUTES).find((route) => route.path === path);
};
