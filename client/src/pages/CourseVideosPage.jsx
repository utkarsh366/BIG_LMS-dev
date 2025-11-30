import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import CourseDetails from '../utils/courseDetailsData.jsx';
import API_URL from "../config.js";

const CourseVideos = () => {
  const { slug, id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      if (slug) {
        // Handle existing static courses
        const courses = Object.values(CourseDetails);
        const foundCourse = courses.find((c) => c.slug === slug);
        setCourse(foundCourse);
        setLoading(false);
      } else if (id) {
        // Handle new DB courses
        try {
          const token = localStorage.getItem("token");
          const response = await fetch(`${API_URL}/api/courses/${id}`, {
            headers: {
              "x-auth-token": token,
            },
          });
          const data = await response.json();
          if (response.ok) {
            setCourse({
              title: data.title,
              courseDefinition: data.description,
              chapters: [
                { name: "Module 1: Introduction", duration: "10:00" }, // Mock chapters for now
                { name: "Module 2: Core Concepts", duration: "15:00" },
                { name: "Module 3: Advanced Topics", duration: "20:00" }
              ]
            });
          } else {
            console.error("Course not found");
          }
        } catch (error) {
          console.error("Error fetching course:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCourse();
  }, [slug, id]);

  if (loading) return <div className="p-10 text-center">Loading course...</div>;
  if (!course) return <div className="p-10 text-center">Course not found.</div>;

  const courseChapters = course.chapters || [];

  const quickLinks = [
    "Course Details",
    "Progress Tracking",
    "Quizzes",
    "Assignments",
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 bg-gray-50 font-sans flex">

      {/* Main Content Area (Left Side) */}
      <div className="flex-1 bg-white shadow-md rounded-lg p-6 mr-6">

        {/* Video Player Placeholder */}
        <div className="relative w-full aspect-video bg-gray-200 rounded-lg overflow-hidden mb-6 flex items-center justify-center">
          {/* Placeholder for a play icon or actual video iframe */}
          <svg className="w-24 h-24 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>

        {/* Video Title and Description */}
        <section className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            {course.title}
          </h1>
          <p className="text-gray-700 leading-relaxed">
            {course.courseDefinition}
          </p>
        </section>

        {/* You can add more sections here like comments, related videos, etc. */}

      </div>

      {/* Sidebar (Right Side) */}
      <div className="w-80 flex-shrink-0">
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">

          {/* Course Outline */}
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Course Outline
          </h2>
          <ul>
            {courseChapters.map((chapter, index) => (
              <li
                key={index}
                className={`flex justify-between items-center py-2 px-3 rounded-md mb-2 
                           ${index === 0 ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <div className="flex items-center">
                  {index === 0 && ( // Display clock icon only for active/first chapter
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l3 3a1 1 0 001.414-1.414L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span>{chapter.name}</span>
                </div>
                <span>{chapter.duration}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 mb-6">

          {/* Your Notes Section */}
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Your Notes
          </h2>
          <textarea
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 mb-4 h-32 resize-y"
            placeholder="Type your notes here..."
          ></textarea>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md shadow-sm transition duration-300 ease-in-out">
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseVideos;