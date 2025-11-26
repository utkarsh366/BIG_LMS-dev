import React from "react";
import { Link, useLocation } from "react-router-dom";

import { MdLogout, MdDashboard } from "react-icons/md";
import { VscRemoteExplorer } from "react-icons/vsc";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { FaMessage, FaBookOpen } from "react-icons/fa6";

const PrivateSidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="h-full w-64 bg-gray-100 border-r border-gray-200 shadow-sm flex flex-col">
      <nav className="flex-1 px-4 py-4 space-y-1">
        <Link
          to="/dashboard"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg font-medium transition-all
          ${isActive("/dashboard")
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
            }`}
        >
          <MdDashboard />
          Dashboard
        </Link>

        <Link
          to="/my-courses"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg font-medium transition-all
          ${isActive("/my-courses")
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
            }`}
        >
          <FaBookOpen />
          My Courses
        </Link>

        <Link
          to="/explore-course"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg font-medium transition-all
          ${isActive("/explore-course")
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
            }`}
        >
          <span>
            <VscRemoteExplorer />
          </span>
          Explore Course
        </Link>

        <Link
          to="/assignments"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg font-medium transition-all
          ${isActive("/assignments")
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
            }`}
        >
          <HiOutlineClipboardDocumentList />
          Assignments
        </Link>

        <Link
          to="/message"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg font-medium transition-all
          ${isActive("/message")
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
            }`}
        >
          <FaMessage />
          Messages
        </Link>
      </nav>

      <div className="px-4 py-4 border-t border-gray-100">
        <Link
          to="/profile"
          className={`flex items-center justify-center gap-3 px-3 py-3 rounded-lg font-medium transition-all border border-slate-300 shadow-sm hover:shadow-md
          ${isActive("/profile")
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
            }`}
        >
          Profile
        </Link>
      </div>

      <div className="px-4 pb-6">
        <Link
          to="/login"
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-all"
        >
          <span>
            <MdLogout />
          </span>
          Logout
        </Link>
      </div>
    </aside>
  );
};

export default PrivateSidebar;
