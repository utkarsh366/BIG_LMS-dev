import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";
import API_URL from "../config.js";

const MyCoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const { showFlash } = useFlashMessage();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`${API_URL}/api/users/my-courses`, {
                    headers: {
                        "x-auth-token": token,
                    },
                });
                const data = await response.json();
                if (response.ok) {
                    setCourses(data);
                } else {
                    console.error("Failed to fetch courses");
                }
            } catch (error) {
                console.error("Error fetching courses:", error);
            }
        };

        fetchCourses();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6 pt-24">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
                    <p className="text-gray-600 mt-2">
                        Access your assigned learning materials.
                    </p>
                </header>

                {courses.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm p-10 text-center">
                        <h2 className="text-xl font-semibold text-gray-800">
                            No courses assigned yet.
                        </h2>
                        <p className="text-gray-600 mt-2">
                            Check back later or contact your trainer.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div
                                key={course.id}
                                className="bg-white shadow-lg border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
                            >
                                <div className="h-40 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                                    <span className="text-white text-4xl font-bold">{course.title.charAt(0)}</span>
                                </div>

                                <div className="p-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {course.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm mt-1 line-clamp-2">{course.description}</p>

                                    <div className="mt-4">
                                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                                            <span>Progress</span>
                                            <span>{course.progress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-indigo-600 h-2 rounded-full"
                                                style={{ width: `${course.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="mt-6">
                                        <Link
                                            to={`/watch/${course.id}`} // Placeholder route for player
                                            className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
                                        >
                                            Start Learning
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCoursesPage;
