import React from "react";
import { Link, useLocation } from "react-router-dom";
// import { cn } from "@/lib/utils";
import { getNavigationRoutes } from "../../routes/routes.config";
import { FileText } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * Application Navigation Component
 */
const AppNav = () => {
  const location = useLocation();
  const routes = getNavigationRoutes();

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] bg-clip-text text-transparent"
          >
            <FileText className="w-6 h-6 text-[#c40cd8]" />
            Newsletter Studio
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {routes.map((route) => {
              const Icon = route.icon;
              const isActive = location.pathname === route.path;

              return (
                <Link
                  key={route.path}
                  to={route.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{route.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AppNav;
