import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logoIcon from "../assets/logo-icon.png";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";
import { CiSearch } from "react-icons/ci";
import { MdMenu } from "react-icons/md";

const PrivateHeader = ({ onMenuClick }) => {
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

  return (
    <header className="w-full h-[70px] flex items-center justify-between px-6 md:px-12 bg-white border-b border-gray-300 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Hamburger Menu */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
        >
          <MdMenu size={24} />
        </button>

        <Link to="/dashboard" className="flex items-center">
          <img src={logoIcon} alt="BIG Language Logo" className="h-12 w-auto" />
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-slate-200 px-3 py-2 rounded-lg">
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-black placeholder-gray-500 dark:placeholder-gray-400 w-32 md:w-48 color-black dark:color-gray-200"
          />
          <button className="text-black dark:text-black hover:text-indigo-600">
            <CiSearch />
          </button>
        </div>

        <button className="px-5 py-2 border border-indigo-600 text-indigo-600 rounded-md font-semibold transition">
          User
        </button>
      </div>
    </header>
  );
};

export default PrivateHeader;
