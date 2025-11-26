import React from "react";
import { Link } from "react-router-dom";

import { useFlashMessage } from "../utils/useFlashMessage.jsx";
import searchIcon from "../assets/search-icon.png";

import CourseDetails from "../utils/courseDetailsData.jsx";

const ExploreCourse = () => {
  const { showFlash } = useFlashMessage();
  const courses = Object.values(CourseDetails);

  const handleEnroll = () => {
    showFlash("This feature is not available right now!", "info");
  };

  return (
    <div className="w-full min-h-screen bg-white p-6">
      <main className="max-w-7xl mx-auto">

        {/* SEARCH BAR */}
        <header className="mb-8">
          <div className="relative w-full max-w-lg mx-auto">
            <span className="absolute left-3 top-1/2 -translate-y-1/2">
              <img src={searchIcon} alt="search" className="w-5 h-5 opacity-70" />
            </span>

            <input
              type="search"
              placeholder="Search for courses..."
              className="w-full pl-11 p-3 rounded-xl bg-white shadow-sm border border-gray-200
                focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>
        </header>

        {/* COURSES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md border border-gray-200 
                         overflow-hidden cursor-pointer hover:shadow-xl hover:scale-105 
                         transition-all duration-300 animate-fadeIn"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img src={c.image} alt={c.title} className="w-full h-44 object-cover" />

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 text-center">
                  {c.title}
                </h3>

                <Link to={`/course-details/${c.slug}`}>
                  <button className="blue-animated-button w-full mt-4 py-2 ">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* LOAD MORE */}
        <div className="flex justify-center mt-10">
          <button
            onClick={handleEnroll}
            className="px-5 py-3 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition font-semibold"
          >
            Load More Courses
          </button>
        </div>
      </main>
    </div>
  );
};

export default ExploreCourse;
