import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";


const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main content area (for Dashboard, Courses, etc.) */}
      <div className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
