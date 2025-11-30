import React, { useState } from "react";
import { Link } from "react-router-dom";
import logoIcon from "../assets/logo-icon.png";
import { CiSearch } from "react-icons/ci";
import { MdAdminPanelSettings, MdMenu } from "react-icons/md";

const AdminHeader = ({ onMenuClick }) => {
    return (
        <header className="w-full h-[60px] flex items-center justify-between px-8 bg-white border-b border-gray-200 shadow-sm">
            {/* Left: Menu + Logo */}
            <div className="flex items-center gap-4">
                {/* Hamburger Menu */}
                <button
                    onClick={onMenuClick}
                    className="lg:hidden text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
                >
                    <MdMenu size={24} />
                </button>

                {/* Logo */}
                <Link to="/admin-dashboard" className="flex items-center gap-3">
                    <img src={logoIcon} alt="BIG Language Logo" className="h-8 w-auto" />
                    <div className="hidden md:block">
                        <h1 className="text-sm font-semibold text-gray-900">BIG Language</h1>
                        <p className="text-xs text-gray-500">Admin Portal</p>
                    </div>
                </Link>
            </div>

            {/* Right: Search & Actions */}
            <div className="flex items-center gap-4">
                {/* Search Bar */}
                <div className="hidden md:flex items-center bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400 w-48"
                    />
                    <button className="text-gray-400 hover:text-gray-600">
                        <CiSearch size={18} />
                    </button>
                </div>

                {/* Admin Badge */}
                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg">
                    <MdAdminPanelSettings className="text-blue-600" size={16} />
                    <span className="text-xs font-medium text-blue-700">Admin</span>
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
