import React from "react";
import { Link } from "react-router-dom";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";

/**
 * 404 Not Found Page Component
 * Route: * (catch-all)
 */
const NotFoundPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="mb-6">
          <AlertCircle className="w-24 h-24 mx-auto text-gray-400" />
        </div>

        {/* Error Code */}
        <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-[#f51398] via-[#c40cd8] to-[#2001fd] bg-clip-text text-transparent">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Link to="/">
            <Button className="gap-2">
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
          <Link to="/templates">
            <Button variant="outline">Browse Templates</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
