import React from "react";
import { Link } from "react-router-dom";

import { useFlashMessage } from "../utils/useFlashMessage.jsx";

// Icons (replace with your images)
import groupIcon from "../assets/group-icon.png";
import messageIcon from "../assets/messages-icon.png";
import manIcon from "../assets/man-icon.png";
import womanIcon from "../assets/woman-icon.png";

import CourseDetails from "../utils/courseDetailsData.jsx";

const MessagePage = () => {
    const { showFlash } = useFlashMessage();
    
      const handleEnroll = () => {
        showFlash("This feature is not available right now!", "info");
      };
  return (
    <div className="flex h-full w-full">
      <main className="flex-1 px-6 py-8">
        <div className="w-full max-w-4xl mx-auto">
          {/* -------- Course Group Chats -------- */}
          <div className="mb-10">
            <h2
              className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3 
  bg-white px-5 py-4 rounded-lg shadow w-full"
            >
              <img src={groupIcon} alt="group" className="w-7 h-7" />
              Course Group Chats
            </h2>

            <div className="flex flex-col gap-4">
              {/* Chat 1 */}
              <div className="flex items-center bg-white p-4 rounded-xl shadow hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold mr-4">
                  C1
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold">
                    Customer Handling Basics
                  </p>
                </div>
                <button onClick={handleEnroll} className="blue-animated-button px-4 py-2">
                  Open Chat
                </button>
              </div>

              {/* Chat 2 */}
              <div className="flex items-center bg-white p-4 rounded-xl shadow hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold mr-4">
                  QA
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold">
                    Quality & Compliance Group
                  </p>
                </div>
                <button onClick={handleEnroll} className="blue-animated-button px-4 py-2">
                  Open Chat
                </button>
              </div>

              {/* Chat 3 */}
              <div className="flex items-center bg-white p-4 rounded-xl shadow hover:shadow-md transition">
                <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center text-white font-bold mr-4">
                  CRM
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold">
                    CRM Navigation Class
                  </p>
                </div>
                <button onClick={handleEnroll} className="blue-animated-button px-4 py-2">
                  Open Chat
                </button>
              </div>
            </div>
          </div>

          {/* -------- Trainers Chats -------- */}
          <div>
            <h2
              className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3 
  bg-white px-5 py-4 rounded-lg shadow w-full"
            >
              <img src={messageIcon} alt="group" className="w-7 h-7" />
              Chat with Trainers
            </h2>

            <div className="flex flex-col gap-4">
              {Object.values(CourseDetails).map((course, index) => {
                const learnerIcon =
                  course.learnergender === "Male" ? manIcon : womanIcon;

                return (
                  <div
                    key={index}
                    className="flex items-center bg-white p-4 rounded-xl shadow hover:shadow-md transition"
                  >
                    {/* Profile Image */}
                    <div className="w-12 h-12 mr-4">
                      <img
                        src={learnerIcon}
                        alt="profile"
                        className="w-full h-full rounded-full object-cover border"
                      />
                    </div>

                    {/* Trainer Details */}
                    <div className="flex-1">
                      <p className="text-gray-900 font-semibold">
                        {course.learnerName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {course.learnerRole}
                      </p>
                    </div>

                    <button onClick={handleEnroll} className="rude-bear-button px-4 py-2 ">
                      Message
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MessagePage;
