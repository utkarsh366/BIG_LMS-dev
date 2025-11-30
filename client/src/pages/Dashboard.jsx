import React, { useEffect, useState } from "react";
import "./css/Dashboard.css";
import { Link, useLocation } from "react-router-dom";
import "./css/Animated.css";
import { motion } from "framer-motion";
import webDevelopment from "../assets/web-development.jpg";
import dataScience from "../assets/data-science.jpg";
import graphicDesign from "../assets/graphic-design.jpg";
import starBadges from "../assets/badges_icons/3star.svg";
import achievementBadges from "../assets/badges_icons/achievement.svg";
import certificateBadges from "../assets/badges_icons/certificate.svg";
import diplomaBadges from "../assets/badges_icons/diploma.svg";
import dymondBadges from "../assets/badges_icons/dymond.svg";
import qualityeBadges from "../assets/badges_icons/quality.svg";

import CourseDetails from "../utils/courseDetailsData.jsx";

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);

    const timer = setTimeout(() => {
      const headerEl = document.getElementsByClassName("alert-header");

      if (headerEl.length > 0) {
        headerEl[0].classList.add("hidden");
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const courses = Object.values(CourseDetails);
  const enrolledCourses = courses.slice(0, 3);

  const location = useLocation();
  const base = location.pathname.split("/")[1];

  return (
    <div className="dashboard-container bg-white p-6">
      <main className="main-content">
        {/* Welcome Section */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Hey, {user.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-gray-500 text-lg font-medium">
              {user.role === 'admin' ? 'Administrator' : 'Student Learner'}
            </p>
          </motion.div>
        )}

        <header
          className="
          alert-header bg-white 
          shadow-md 
          border border-gray-200 
          rounded-xl 
          p-6 
          mb-6 
          transition-all duration-500
        "
        >
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user ? user.name.split(' ')[0] : 'User'}!
          </h1>

          <p className="text-gray-600 mt-1">
            You have{" "}
            <span className="text-indigo-600 font-semibold">3 courses</span> in
            progress. Keep up the great work!
          </p>
        </header>

        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          <div className="bg-gray-100 p-5 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[90px] hover:shadow-md transition">
            <div className="text-sm text-gray-500 font-medium text-center">
              Total Courses
            </div>
            <div className="text-3xl font-extrabold text-gray-800">12</div>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[90px] hover:shadow-md transition">
            <div className="text-sm text-gray-500 font-medium text-center">
              In Progress
            </div>
            <div className="text-3xl font-extrabold text-gray-800">5</div>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[90px] hover:shadow-md transition">
            <div className="text-sm text-gray-500 font-medium text-center">
              Completed
            </div>
            <div className="text-3xl font-extrabold text-gray-800">7</div>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[90px] hover:shadow-md transition">
            <div className="text-sm text-gray-500 font-medium text-center">
              Completion %
            </div>
            <div className="text-3xl font-extrabold text-gray-800">58%</div>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[90px] hover:shadow-md transition">
            <div className="text-sm text-gray-500 font-medium text-center">
              Learning Hours
            </div>
            <div className="text-3xl font-extrabold text-gray-800">42h</div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Your Enrolled Courses
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course, index) => (
              <div
                key={index}
                className="bg-white shadow-lg border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-40 object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {course.title}
                  </h3>
                  <p className="text-gray-500">{course.learnerName}</p>

                  <p className="text-sm text-gray-600 mt-2">
                    Progress {course.progress || "60%"} Complete
                  </p>

                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{ width: course.progress || "60%" }}
                    ></div>
                  </div>

                  <div className="flex justify-evenly gap-2 mt-4">
                    <Link
                      to={`/${base}/watch/${course.slug}`}
                      className="blue-animated-button px-4 py-2"
                    >
                      Continue
                    </Link>

                    <Link
                      to={`/explore-course`}
                      className="rude-bear-button px-4 py-2"
                    >
                      Explore
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
          {/* LEFT: Learning Path */}
          <div
            className="bg-white shadow-md rounded-xl p-6 border border-gray-200 
                  transition-all duration-500 hover:shadow-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">📋</span>
              <h2 className="text-lg font-semibold text-gray-800">
                Learning Path
              </h2>
            </div>

            <ul className="space-y-4">
              {/* Completed */}
              <li className="flex items-start gap-3 animate-fade-in">
                <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                <div className="bg-green-50 p-3 rounded-lg border border-green-200 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-800">
                    CX Foundation
                  </h3>
                  <p className="text-xs text-gray-600">
                    Basics of customer interaction & communication.
                  </p>
                </div>
              </li>

              {/* Current */}
              <li className="flex items-start gap-3 animate-slide-left">
                <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-800">
                    Email Handling
                  </h3>
                  <p className="text-xs text-gray-600">
                    Learn ticket resolution and email etiquette.
                  </p>
                </div>
              </li>

              {/* Pending */}
              <li className="flex items-start gap-3 animate-fade-in">
                <div className="w-3 h-3 bg-gray-400 rounded-full mt-2"></div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-800">
                    Chat Handling
                  </h3>
                  <p className="text-xs text-gray-600">
                    Real-time chat support, tone & macros.
                  </p>
                </div>
              </li>

              {/* Tools */}
              <li className="flex items-start gap-3 animate-fade-in">
                <div className="w-3 h-3 bg-gray-400 rounded-full mt-2"></div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-800">
                    CRM Tools Training
                  </h3>
                  <p className="text-xs text-gray-600">
                    Master navigating CRM platforms.
                  </p>
                </div>
              </li>

              {/* Final */}
              <li className="flex items-start gap-3 animate-fade-in">
                <div className="w-3 h-3 bg-gray-400 rounded-full mt-2"></div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-800">
                    Final Assessment
                  </h3>
                  <p className="text-xs text-gray-600">
                    Earn your certification.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* RIGHT: Badges */}
          <div
            className="bg-white shadow-md rounded-xl p-6 border border-gray-200 
                  transition-all duration-500 hover:shadow-xl"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🏅</span>
              <h1 className="text-lg font-semibold text-gray-800">
                Your Badges
              </h1>
            </div>

            <h2 className="text-sm text-gray-500 mb-4">Earned Badges</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Badge 1 */}
              <div
                className="flex flex-col items-center p-3 bg-gray-50 rounded-lg shadow-sm 
                      hover:scale-105 transition transform duration-300"
              >
                <div className="w-14 h-14">
                  <img
                    src={starBadges}
                    alt="Web Dev"
                    className="w-full h-full     object-cover"
                  />
                </div>
                <p className="text-xs font-semibold mt-2 text-gray-700">
                  3 Star
                </p>
              </div>

              {/* Badge 2 */}
              <div
                className="flex flex-col items-center p-3 bg-gray-50 rounded-lg shadow-sm 
                      hover:scale-105 transition transform duration-300"
              >
                <div className="w-14 h-14">
                  <img
                    src={achievementBadges}
                    alt="Web Dev"
                    className="w-full h-full     object-cover"
                  />
                </div>
                <p className="text-xs font-semibold mt-2 text-gray-700">
                  Achievement
                </p>
              </div>

              {/* Badge 3 */}
              <div
                className="flex flex-col items-center p-3 bg-gray-50 rounded-lg shadow-sm 
                      hover:scale-105 transition transform duration-300"
              >
                <div className="w-14 h-14">
                  <img
                    src={diplomaBadges}
                    alt="Web Dev"
                    className="w-full h-full     object-cover"
                  />
                </div>
                <p className="text-xs font-semibold mt-2 text-gray-700">
                  Diploma
                </p>
              </div>
            </div>
            <h2 className="text-sm text-gray-500 mt-10 mb-4">Pending Badges</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Badge 1 */}
              <div
                className="flex flex-col items-center p-3 bg-gray-50 rounded-lg shadow-sm 
                      hover:scale-105 transition transform duration-300"
              >
                <div className="w-14 h-14">
                  <img
                    src={certificateBadges}
                    alt="Web Dev"
                    className="w-full h-full     object-cover"
                  />
                </div>
                <p className="text-xs font-semibold mt-2 text-gray-700">
                  Certificate
                </p>
              </div>

              {/* Badge 2 */}
              <div
                className="flex flex-col items-center p-3 bg-gray-50 rounded-lg shadow-sm 
                      hover:scale-105 transition transform duration-300"
              >
                <div className="w-14 h-14">
                  <img
                    src={dymondBadges}
                    alt="Web Dev"
                    className="w-full h-full     object-cover"
                  />
                </div>
                <p className="text-xs font-semibold mt-2 text-gray-700">
                  Dymond
                </p>
              </div>

              {/* Badge 3 */}
              <div
                className="flex flex-col items-center p-3 bg-gray-50 rounded-lg shadow-sm 
                      hover:scale-105 transition transform duration-300"
              >
                <div className="w-14 h-14">
                  <img
                    src={qualityeBadges}
                    alt="Web Dev"
                    className="w-full h-full     object-cover"
                  />
                </div>
                <p className="text-xs font-semibold mt-2 text-gray-700">
                  Quality
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
