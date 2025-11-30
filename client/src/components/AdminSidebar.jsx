import React from "react";
import { Link, useLocation } from "react-router-dom";
import { MdLogout, MdDashboard, MdPeople, MdClose } from "react-icons/md";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { FiBook } from "react-icons/fi";

const AdminSidebar = ({ isOpen, onClose }) => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    const menuItems = [
        {
            path: "/admin-dashboard",
            icon: <MdDashboard size={18} />,
            label: "Dashboard",
        },
        {
            path: "/admin-course-management",
            icon: <HiOutlineClipboardDocumentList size={18} />,
            label: "Course Management",
        },
        {
            path: "/admin-course-table",
            icon: <FiBook size={18} />,
            label: "All Courses",
        },
        {
            path: "/admin-users",
            icon: <MdPeople size={18} />,
            label: "Users",
        },
    ];

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-[60px] left-0 h-[calc(100vh-60px)] w-64 bg-gray-100 border-r border-gray-200 shadow-xl flex flex-col z-50 transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                    }`}
            >
                {/* Close Button (Mobile Only) */}
                <button
                    onClick={onClose}
                    className="lg:hidden absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                >
                    <MdClose size={24} />
                </button>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-4 space-y-1 mt-8 lg:mt-0">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={`flex items-center gap-3 px-3 py-3 rounded-lg font-medium transition-all ${isActive(item.path)
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                                }`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                {/* Logout Button */}
                <div className="px-4 pb-6">
                    <Link
                        to="/login"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-all"
                    >
                        <MdLogout size={18} />
                        <span>Logout</span>
                    </Link>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;
