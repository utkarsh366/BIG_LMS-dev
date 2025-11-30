import React, { useState, useEffect } from "react";
import CourseDetails from "../utils/courseDetailsData.jsx";
import API_URL from "../config.js";

const AdminCourseTable = () => {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [courses, setCourses] = useState([]);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await fetch(`${API_URL}/api/courses`, {
                headers: { "x-auth-token": token },
            });
            const data = await res.json();
            if (res.ok) setCourses(data);
        } catch (err) {
            console.error(err);
        }
    };

    // Get static courses from courseDetailsData
    const staticCourses = Object.values(CourseDetails);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Courses List</h1>
                    <p className="text-gray-600 mt-2">
                        Manage and view all available courses
                    </p>
                </header>

                {/* Database Courses */}
                {courses.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Uploaded Courses
                        </h2>
                        <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Title
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Description
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Created Date
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {courses.map((course) => (
                                        <tr key={course.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {course.title}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {course.description || "No description"}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(course.created_at).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <button
                                                    onClick={() => setSelectedCourse(course)}
                                                    className="text-blue-600 hover:text-blue-900 font-medium"
                                                >
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {/* Static Courses */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        Available Courses
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {staticCourses.map((course, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                                onClick={() => setSelectedCourse(course)}
                            >
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {course.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {course.subheading}
                                    </p>
                                    <div className="flex items-center justify-between mt-3">
                                        <span className="text-sm text-gray-500">
                                            ⭐ {course.rating} ({course.reviews})
                                        </span>
                                        <span className="text-sm font-medium text-blue-600">
                                            View Details
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Course Details Modal */}
                {selectedCourse && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        {selectedCourse.title}
                                    </h2>
                                    <button
                                        onClick={() => setSelectedCourse(null)}
                                        className="text-gray-400 hover:text-gray-600 text-2xl"
                                    >
                                        ×
                                    </button>
                                </div>

                                {selectedCourse.image && (
                                    <img
                                        src={selectedCourse.image}
                                        alt={selectedCourse.title}
                                        className="w-full h-64 object-cover rounded-lg mb-4"
                                    />
                                )}

                                <div className="space-y-4">
                                    {selectedCourse.subheading && (
                                        <p className="text-gray-600">{selectedCourse.subheading}</p>
                                    )}

                                    {selectedCourse.learnerName && (
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <span className="font-semibold">Learner:</span>{" "}
                                                {selectedCourse.learnerName}
                                            </div>
                                            <div>
                                                <span className="font-semibold">Role:</span>{" "}
                                                {selectedCourse.learnerRole}
                                            </div>
                                            {selectedCourse.rating && (
                                                <div>
                                                    <span className="font-semibold">Rating:</span> ⭐{" "}
                                                    {selectedCourse.rating}
                                                </div>
                                            )}
                                            {selectedCourse.reviews && (
                                                <div>
                                                    <span className="font-semibold">Reviews:</span>{" "}
                                                    {selectedCourse.reviews}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {selectedCourse.aboutCourse && (
                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">
                                                About Course:
                                            </h3>
                                            <p className="text-gray-600">
                                                {selectedCourse.aboutCourse}
                                            </p>
                                        </div>
                                    )}

                                    {selectedCourse.whatYouLearn && (
                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">
                                                What You'll Learn:
                                            </h3>
                                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                                                {selectedCourse.whatYouLearn.map((point, idx) => (
                                                    <li key={idx}>{point}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {selectedCourse.description && (
                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">
                                                Description:
                                            </h3>
                                            <p className="text-gray-600">
                                                {selectedCourse.description}
                                            </p>
                                        </div>
                                    )}

                                    {selectedCourse.created_at && (
                                        <div className="text-sm text-gray-500">
                                            Created:{" "}
                                            {new Date(selectedCourse.created_at).toLocaleDateString()}
                                        </div>
                                    )}
                                </div>

                                <div className="mt-6 flex justify-end">
                                    <button
                                        onClick={() => setSelectedCourse(null)}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminCourseTable;
