import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logoIcon from "../assets/logo-icon.png";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";

const PublicHeader = () => {
    const [scrolled, setScrolled] = useState(false);
    const { showFlash } = useFlashMessage();
    
      const handleEnroll = () => {
        showFlash("This feature is not available right now!", "info");
      };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const [open, setOpen] = useState(false);
    
    return (
        <section className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-dark">
            <header
                className={`
                    fixed top-0 left-1/2 -translate-x-1/2 
                    w-full h-[70px]
                    bg-white flex items-center justify-between 
                    px-10 z-[1000] transition-all duration-300
                    ${scrolled ? "border-b border-gray-300 bg-white/90 backdrop-blur-md" : ""}
                `}
            >
                <Link to="/" className="flex items-center">
                    <img src={logoIcon} alt="BIG Language Logo" className="h-14 w-auto" />
                </Link>

                <nav className="flex items-center gap-8">
                    <Link
                        to="/"
                        className="text-gray-600 text-[18px] font-medium hover:text-blue-400"
                    >
                        Home
                    </Link>

                    <a
                        href="#courses"
                        onClick={handleEnroll}
                        className="text-gray-600 text-[18px] font-medium hover:text-blue-400"
                    >
                        Courses
                    </a>

                    <a
                        href="#how-it-works"
                        onClick={handleEnroll}
                        className="text-gray-600 text-[18px] font-medium hover:text-blue-400"
                    >
                        How It Works
                    </a>
                </nav>
                <div className="flex items-center gap-4">
                    <Link to="/login">
                        <button className="px-5 py-2 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 transition">
                            Login
                        </button>
                    </Link>

                    <button className="px-5 py-2 border border-indigo-600 text-indigo-600 rounded-md font-semibold hover:bg-indigo-50 transition">
                        Signup
                    </button>
                </div>
            </header>
        </section>
    );
};

export default PublicHeader;
