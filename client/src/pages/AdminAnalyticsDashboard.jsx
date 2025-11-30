import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MdPeople, MdSchool, MdTrendingUp, MdAssignment } from "react-icons/md";
import API_URL from "../config.js";

const AdminAnalyticsDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalCourses: 0,
        activeEnrollments: 0,
        completionRate: 0,
    });
    const [users, setUsers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [usersRes, coursesRes] = await Promise.all([
                fetch(`${API_URL}/api/users`, {
                    headers: { "x-auth-token": token },
                }),
                fetch(`${API_URL}/api/courses`, {
                    headers: { "x-auth-token": token },
                }),
            ]);

            const usersData = await usersRes.json();
            const coursesData = await coursesRes.json();

            if (usersRes.ok) setUsers(usersData);
            if (coursesRes.ok) setCourses(coursesData);

            setStats({
                totalUsers: usersData.length || 0,
                totalCourses: coursesData.length || 0,
                activeEnrollments: 0,
                completionRate: 75,
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            title: "Total Users",
            value: stats.totalUsers,
            icon: <MdPeople size={32} />,
            color: "bg-blue-500",
            onClick: () => navigate("/admin-users"),
        },
        {
            title: "Total Courses",
            value: stats.totalCourses,
            icon: <MdSchool size={32} />,
            color: "bg-purple-500",
            onClick: () => navigate("/admin-course-table"),
        },
        {
            title: "Active Enrollments",
            value: stats.activeEnrollments,
            icon: <MdAssignment size={32} />,
            color: "bg-green-500",
            onClick: () => { },
        },
        {
            title: "Completion Rate",
            value: `${stats.completionRate}%`,
            icon: <MdTrendingUp size={32} />,
            color: "bg-orange-500",
            onClick: () => { },
        },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-gray-500 text-lg">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Analytics Dashboard
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Platform statistics and insights at a glance
                    </p>
                </header>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statCards.map((card, index) => (
                        <div
                            key={index}
                            onClick={card.onClick}
                            className={`${card.color} rounded-xl shadow-lg p-6 text-white cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl`}
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-white/80 text-sm font-medium mb-1">
                                        {card.title}
                                    </p>
                                    <p className="text-4xl font-bold">{card.value}</p>
                                </div>
                                <div className="opacity-80">{card.icon}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <button
                        onClick={() => navigate("/admin-course-management")}
                        className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all border-2 border-blue-200 hover:border-blue-400"
                    >
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                            Upload Course
                        </h3>
                        <p className="text-sm text-gray-600">
                            Add new SCORM packages and assign to users
                        </p>
                    </button>

                    <button
                        onClick={() => navigate("/admin-users")}
                        className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all border-2 border-purple-200 hover:border-purple-400"
                    >
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                            Manage Users
                        </h3>
                        <p className="text-sm text-gray-600">
                            View and manage all registered users
                        </p>
                    </button>

                    <button
                        onClick={() => navigate("/admin-course-table")}
                        className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all border-2 border-green-200 hover:border-green-400"
                    >
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                            View Courses
                        </h3>
                        <p className="text-sm text-gray-600">
                            Browse all available courses
                        </p>
                    </button>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Users */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
                            <button
                                onClick={() => navigate("/admin-users")}
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                                View All →
                            </button>
                        </div>
                        <div className="space-y-3">
                            {users.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">No users yet</p>
                            ) : (
                                users.slice(0, 5).map((user) => (
                                    <div
                                        key={user.id}
                                        className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition cursor-pointer"
                                        onClick={() => navigate(`/admin-user-details/${user.id}`)}
                                    >
                                        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-900">{user.name}</p>
                                            <p className="text-sm text-gray-500">{user.email}</p>
                                        </div>
                                        <span className="text-xs text-gray-400">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Recent Courses */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900">
                                Recent Courses
                            </h2>
                            <button
                                onClick={() => navigate("/admin-course-table")}
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                                View All →
                            </button>
                        </div>
                        <div className="space-y-3">
                            {courses.length === 0 ? (
                                <p className="text-gray-500 text-center py-4">
                                    No courses yet
                                </p>
                            ) : (
                                courses.slice(0, 5).map((course) => (
                                    <div
                                        key={course.id}
                                        className="p-3 hover:bg-gray-50 rounded-lg transition cursor-pointer"
                                    >
                                        <p className="font-medium text-gray-900">{course.title}</p>
                                        <p className="text-sm text-gray-500 line-clamp-1">
                                            {course.description || "No description"}
                                        </p>
                                        <span className="text-xs text-gray-400">
                                            {new Date(course.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminAnalyticsDashboard;
