import React, { useState } from "react";
import profilePhoto from "../assets/user-profile-photo.png";
import {
  FaLock,
  FaEnvelope,
  FaBell,
  FaGlobe,
  FaPhone,
  FaBuilding,
  FaBook,
  FaCalendarAlt,
} from "react-icons/fa";
import { FcManager } from "react-icons/fc";

const user = {
  fullName: "User Singh",
  role: "DTP Specialist",
  profilePhoto: profilePhoto,
  email: "user.singh@biglanguage.com",
  phone: "+91 123-4567-890",
  department: "DTP",
  Manager: "Vikrant Sharma",
  joinedDate: "2025-08-01",
};

export default function UserProfilePage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState("English");

  return (
    <div className="p-4 bg-slate-50 mt-[7vh]">
      {/* HEADER */}
      <header className="w-full h-[7vh] flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-2">
        {/* Profile + Name */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl">
            <img
              src={user.profilePhoto}
              alt="Profile"
              className="object-cover w-30 h-30"
            />
          </div>

          <div className="text-center sm:text-left">
            <h1 className="text-4xl font-extrabold text-slate-900">
              {user.fullName}
            </h1>
            <p className="text-indigo-600 font-semibold mt-1">{user.role}</p>
          </div>
        </div>

        {/* Button */}
        <button className="px-5 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow hover:bg-indigo-700 transition">
          Change Profile Photo
        </button>
      </header>

      {/* BODY */}
      <main className="flex flex-col gap-8 mt-12">
        {/* USER INFO */}
        <section className="w-full bg-white rounded-2xl shadow-md p-6 space-y-6">
          <h2 className="text-xl font-semibold text-slate-800">
            User Information
          </h2>

          <div className="flex flex-col gap-4">
            <InfoCard
              label="Email"
              icon={<FaEnvelope className="text-indigo-500" />}
            >
              {user.email}
            </InfoCard>

            <InfoCard
              label="Phone"
              icon={<FaPhone className="text-green-500" />}
            >
              {user.phone}
            </InfoCard>

            <InfoCard
              label="Department"
              icon={<FaBuilding className="text-orange-500" />}
            >
              {user.department}
            </InfoCard>

            <InfoCard
              label="Manager Name"
              icon={<FcManager className="text-blue-500" />}
            >
              {user.Manager}
            </InfoCard>

            <InfoCard
              label="Joined Date"
              icon={<FaCalendarAlt className="text-pink-500" />}
            >
              {new Date(user.joinedDate).toLocaleDateString()}
            </InfoCard>
          </div>
        </section>

        {/* SETTINGS */}
        <section className="w-full bg-white rounded-2xl shadow-md p-6 space-y-6">
          <h2 className="text-xl font-semibold text-slate-800">
            Account Settings
          </h2>

          <div className="flex flex-col gap-6">
            <SettingCard
              icon={<FaLock className="text-indigo-500" />}
              label="Change Password"
            >
              <button className="text-indigo-600 hover:underline">
                Update
              </button>
            </SettingCard>

            <SettingCard
              icon={<FaEnvelope className="text-blue-500" />}
              label="Update Email"
            >
              <button className="text-indigo-600 hover:underline">
                Update
              </button>
            </SettingCard>

            <SettingCard
              icon={<FaBell className="text-yellow-500" />}
              label="Notifications"
            >
              <label className="inline-flex relative items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notificationsEnabled}
                  onChange={() => setNotificationsEnabled((prev) => !prev)}
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-indigo-600 transition"></div>
                <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition peer-checked:translate-x-5 peer-checked:bg-indigo-500"></span>
              </label>
            </SettingCard>

            {/* Language Dropdown With Better Styling */}
            <SettingCard
              icon={<FaGlobe className="text-green-600" />}
              label="Language"
            >
              <select
                className="border border-slate-300 rounded-lg px-3 py-2 bg-white shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </SettingCard>
          </div>
        </section>
      </main>
    </div>
  );
}

/* REUSABLE CARDS */

function InfoCard({ label, icon, children }) {
  return (
    <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="text-2xl">{icon}</div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-lg font-semibold text-slate-800">{children}</p>
      </div>
    </div>
  );
}

function SettingCard({ label, icon, children }) {
  return (
    <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <div className="text-2xl">{icon}</div>
        <p className="font-medium text-slate-700">{label}</p>
      </div>
      {children}
    </div>
  );
}
