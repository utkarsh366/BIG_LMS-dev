import React, { useState } from "react";

import { useFlashMessage } from "../utils/useFlashMessage.jsx";
const assignmentsData = [
  {
    id: 1,
    title: "Web Development Quiz",
    description: "Complete the quiz covering HTML, CSS, and JavaScript basics.",
    dueDate: "2025-02-28",
    status: "Pending",
  },
  {
    id: 2,
    title: "React Component Task",
    description: "Build a reusable card component using props and state.",
    dueDate: "2025-02-26",
    status: "Pending",
  },
  {
    id: 3,
    title: "Database Mini Project",
    description: "Design a student course database and submit ER diagram.",
    dueDate: "2025-02-20",
    status: "Overdue",
  },
  {
    id: 4,
    title: "Python OOP Assignment",
    description: "Create 3 classes demonstrating inheritance and polymorphism.",
    dueDate: "2025-03-02",
    status: "Completed",
  },
  {
    id: 5,
    title: "Data Science Case Study",
    description: "Analyze the sales dataset and submit insights with charts.",
    dueDate: "2025-03-05",
    status: "Pending",
  },
  {
    id: 6,
    title: "UI/UX Wireframe Task",
    description: "Create wireframes for the LMS dashboard using Figma.",
    dueDate: "2025-02-25",
    status: "Completed",
  },
  {
    id: 7,
    title: "Digital Marketing Plan",
    description: "Prepare a social media marketing plan for a brand.",
    dueDate: "2025-03-01",
    status: "Pending",
  },
  {
    id: 8,
    title: "Photography Shot List",
    description: "Capture 10 photos demonstrating lighting techniques.",
    dueDate: "2025-02-27",
    status: "Overdue",
  },
];


const statusClasses = {
  Pending: "bg-indigo-100 text-indigo-800",
  Completed: "bg-green-100 text-green-700",
  Overdue: "bg-red-100 text-red-800",
};

export default function AssignmentsPage() {
    const { showFlash } = useFlashMessage();
    
      const handleEnroll = () => {
        showFlash("This feature is not available right now!", "info");
      };
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Pending", "Completed"];

  const filteredAssignments = assignmentsData.filter((assignment) => {
    const matchesSearch =
      assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab =
      activeTab === "All" ? true : assignment.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className=" max-w-7xl mx-auto p-6">

      <div className="bg-white rounded-xl shadow-md p-6 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <input
          type="text"
          placeholder="Search assignments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-64 px-4 py-2 border border-slate-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />

        <nav className="flex space-x-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                activeTab === tab
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredAssignments.length === 0 ? (
          <p className="text-center text-slate-500 col-span-full">
            No assignments found.
          </p>
        ) : (
          filteredAssignments.map(({ id, title, description, dueDate, status }) => (
            <div
              key={id}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition"
            >
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                  {title}
                </h2>
                <p className="text-slate-700 mb-4">{description}</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">
                  Due:{" "}
                  <time dateTime={dueDate}>
                    {new Date(dueDate).toLocaleDateString()}
                  </time>
                </span>
                <span
                  className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${statusClasses[status]}`}
                >
                  {status}
                </span>
              </div>

              <button onClick={handleEnroll}
                className="blue-animated-button mt-6 w-full py-2 font-medium"
                type="button"
              >
                {status === "Pending" ? "Start Now" : "View Details"}
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}