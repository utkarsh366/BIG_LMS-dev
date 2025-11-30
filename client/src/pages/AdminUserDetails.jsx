import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";
import API_URL from "../config.js";

const AdminUserDetails = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const { showFlash } = useFlashMessage();
    const [user, setUser] = useState(null);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchUserDetails();
    }, [userId]);

    const fetchUserDetails = async () => {
        try {
            const res = await fetch(
                `${API_URL}/api/users/${userId}/details`,
                {
                    headers: { "x-auth-token": token },
                }
            );
            const data = await res.json();
            if (res.ok) {
                setUser(data.user);
                setEnrolledCourses(data.enrolledCourses || []);
            } else {
                showFlash("Failed to fetch user details", "error");
            }
        } catch (err) {
            console.error(err);
            showFlash("Server error", "error");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-gray-500 text-lg">Loading user details...</div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        User Not Found
                    </h2>
                    <Link
                        to="/admin-users"
                        className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                        ← Back to Users
                    </Link>
                </div>
            </div>
        );
    }

    const completedCourses = enrolledCourses.filter((c) => c.progress === 100);
    const inProgressCourses = enrolledCourses.filter(
        (c) => c.progress > 0 && c.progress < 100
    );
    const notStartedCourses = enrolledCourses.filter((c) => c.progress === 0);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Back Button */}
                <div className="mb-6">
                    <button
                        onClick={() => navigate("/admin-users")}
                        className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
                    >
                        ← Back to Users
                    </button>
                </div>

                {/* User Profile Card */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 mb-8">
                    <div className="flex items-start gap-6">
                        <div className="flex-shrink-0">
                            <div className="h-24 w-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-4xl font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {user.name}
                            </h1>
                            <p className="text-gray-600 mb-4">{user.email}</p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <span className="text-sm text-gray-500">Role:</span>
                                    <p className="font-semibold text-gray-900 capitalize">
                                        {user.role === "admin" ? "Admin" : "Student"}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Department:</span>
                                    <p className="font-semibold text-gray-900">
                                        {user.department || "Not Assigned"}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-sm text-gray-500">Joined Date:</span>
                                    <p className="font-semibold text-gray-900">
                                        {new Date(user.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            Total Enrolled
                        </h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">
                            {enrolledCourses.length}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            Completed
                        </h3>
                        <p className="text-3xl font-bold text-green-600 mt-2">
                            {completedCourses.length}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            In Progress
                        </h3>
                        <p className="text-3xl font-bold text-blue-600 mt-2">
                            {inProgressCourses.length}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            Not Started
                        </h3>
                        <p className="text-3xl font-bold text-gray-600 mt-2">
                            {notStartedCourses.length}
                        </p>
                    </div>
                </div>

                {/* Enrolled Courses */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Enrolled Courses
                    </h2>

                    {enrolledCourses.length === 0 ? (
                        <div className="text-center py-10 text-gray-500">
                            No courses enrolled yet
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Completed Courses */}
                            {completedCourses.length > 0 && (
                                <div>
                                    <h3 className="text-lg font-semibold text-green-600 mb-4">
                                        ✓ Completed Courses ({completedCourses.length})
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {completedCourses.map((course) => (
                                            <div
                                                key={course.id}
                                                className="border border-green-200 bg-green-50 rounded-lg p-4"
                                            >
                                                <h4 className="font-semibold text-gray-900">
                                                    {course.title}
                                                </h4>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    {course.description}
                                                </p>
                                                <div className="mt-3 flex items-center justify-between">
                                                    <span className="text-sm text-green-600 font-medium">
                                                        100% Complete
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        Assigned:{" "}
                                                        {new Date(course.assigned_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* In Progress Courses */}
                            {inProgressCourses.length > 0 && (
                                <div>
                                    <h3 className="text-lg font-semibold text-blue-600 mb-4">
                                        📚 In Progress ({inProgressCourses.length})
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {inProgressCourses.map((course) => (
                                            <div
                                                key={course.id}
                                                className="border border-blue-200 bg-blue-50 rounded-lg p-4"
                                            >
                                                <h4 className="font-semibold text-gray-900">
                                                    {course.title}
                                                </h4>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    {course.description}
                                                </p>
                                                <div className="mt-3">
                                                    <div className="flex justify-between text-sm mb-1">
                                                        <span className="text-gray-600">Progress</span>
                                                        <span className="font-medium text-blue-600">
                                                            {course.progress}%
                                                        </span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div
                                                            className="bg-blue-600 h-2 rounded-full"
                                                            style={{ width: `${course.progress}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-xs text-gray-500 mt-2 block">
                                                        Assigned:{" "}
                                                        {new Date(course.assigned_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Not Started Courses */}
                            {notStartedCourses.length > 0 && (
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-600 mb-4">
                                        ⏳ Not Started ({notStartedCourses.length})
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {notStartedCourses.map((course) => (
                                            <div
                                                key={course.id}
                                                className="border border-gray-200 bg-gray-50 rounded-lg p-4"
                                            >
                                                <h4 className="font-semibold text-gray-900">
                                                    {course.title}
                                                </h4>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    {course.description}
                                                </p>
                                                <div className="mt-3">
                                                    <span className="text-sm text-gray-500">
                                                        Not started yet
                                                    </span>
                                                    <span className="text-xs text-gray-500 mt-2 block">
                                                        Assigned:{" "}
                                                        {new Date(course.assigned_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetails;
