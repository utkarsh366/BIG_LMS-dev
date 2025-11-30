import React from "react";
import { Link } from "react-router-dom";

const AdminFooter = () => {
    return (
        <footer className="bg-gray-800 text-gray-300 border-t border-gray-700">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Admin Tools */}
                    <div>
                        <h3 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">
                            Admin Tools
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/admin-dashboard" className="hover:text-white transition">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin-users" className="hover:text-white transition">
                                    User Management
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin-course-table" className="hover:text-white transition">
                                    Course Management
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* System Info */}
                    <div>
                        <h3 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">
                            System
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    System Status
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Documentation
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    API Reference
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Release Notes
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">
                            Support
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Admin Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Contact IT Support
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Report an Issue
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Feature Requests
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
                        <div className="flex items-center gap-4">
                            <p className="text-gray-400">
                                © {new Date().getFullYear()} BIG Language LMS - Admin Panel
                            </p>
                            <span className="text-gray-600">|</span>
                            <span className="text-green-400 flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                System Online
                            </span>
                        </div>
                        <div className="flex gap-4 text-gray-400">
                            <a href="#" className="hover:text-white transition">
                                Privacy
                            </a>
                            <a href="#" className="hover:text-white transition">
                                Terms
                            </a>
                            <a href="#" className="hover:text-white transition">
                                Security
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default AdminFooter;
