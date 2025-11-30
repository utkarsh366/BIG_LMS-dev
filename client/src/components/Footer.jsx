import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">BIG Language LMS</h3>
                        <p className="text-sm mb-4">
                            Empowering learners worldwide with quality education and innovative learning solutions.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="w-8 h-8 bg-gray-800 hover:bg-blue-600 rounded flex items-center justify-center transition"
                                aria-label="Facebook"
                            >
                                <FaFacebookF size={16} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 bg-gray-800 hover:bg-blue-400 rounded flex items-center justify-center transition"
                                aria-label="Twitter"
                            >
                                <FaTwitter size={16} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 bg-gray-800 hover:bg-blue-700 rounded flex items-center justify-center transition"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedinIn size={16} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 bg-gray-800 hover:bg-pink-600 rounded flex items-center justify-center transition"
                                aria-label="Instagram"
                            >
                                <FaInstagram size={16} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 bg-gray-800 hover:bg-red-600 rounded flex items-center justify-center transition"
                                aria-label="YouTube"
                            >
                                <FaYoutube size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/dashboard" className="hover:text-white transition">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link to="/my-courses" className="hover:text-white transition">
                                    My Courses
                                </Link>
                            </li>
                            <li>
                                <Link to="/explore-course" className="hover:text-white transition">
                                    Explore Courses
                                </Link>
                            </li>
                            <li>
                                <Link to="/assignments" className="hover:text-white transition">
                                    Assignments
                                </Link>
                            </li>
                            <li>
                                <Link to="/profile" className="hover:text-white transition">
                                    My Profile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    FAQs
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Community
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Contact Support
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Cookie Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Accessibility
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Sitemap
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-gray-400">
                            © {new Date().getFullYear()} BIG Language LMS. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <a href="#" className="text-gray-400 hover:text-white transition">
                                English
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition">
                                USD
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
