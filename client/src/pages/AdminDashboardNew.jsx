import React, { useState, useEffect } from "react";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";

const AdminDashboard = () => {
    const { showFlash } = useFlashMessage();
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeUsers: 0,
        inactiveUsers: 0,
        activeEnrollments: 0,
    });
    const [users, setUsers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [selectedUser, setSelectedUser] = useState("");
    const [selectedCourse, setSelectedCourse] = useState("");
    const [uploadFile, setUploadFile] = useState(null);
    const [uploadTitle, setUploadTitle] = useState("");
    const [uploadDesc, setUploadDesc] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchUsers();
        fetchCourses();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/users", {
                headers: { "x-auth-token": token },
            });
            const data = await res.json();
            if (res.ok) {
                setUsers(data);
                // Calculate stats
                setStats({
                    totalUsers: data.length,
                    activeUsers: data.length, // You can add logic to determine active users
                    inactiveUsers: 0,
                    activeEnrollments: 0, // This would need a separate API call
                });
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchCourses = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/courses", {
                headers: { "x-auth-token": token },
            });
            const data = await res.json();
            if (res.ok) setCourses(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!uploadFile) return showFlash("Please select a file", "error");

        const formData = new FormData();
        formData.append("scormPackage", uploadFile);
        formData.append("title", uploadTitle);
        formData.append("description", uploadDesc);

        try {
            const res = await fetch("http://localhost:5000/api/courses/upload", {
                method: "POST",
                headers: { "x-auth-token": token },
                body: formData,
            });
            const data = await res.json();
            if (res.ok) {
                showFlash("Course uploaded successfully!", "success");
                setUploadTitle("");
                setUploadDesc("");
                setUploadFile(null);
                fetchCourses();
            } else {
                showFlash(data.message || "Upload failed", "error");
            }
        } catch (err) {
            console.error(err);
            showFlash("Server error", "error");
        }
    };

    const handleAssign = async (e) => {
        e.preventDefault();
        if (!selectedUser || !selectedCourse)
            return showFlash("Select user and course", "error");

        try {
            const res = await fetch("http://localhost:5000/api/courses/assign", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-auth-token": token,
                },
                body: JSON.stringify({
                    userId: selectedUser,
                    courseId: selectedCourse,
                }),
            });
            const data = await res.json();
            if (res.ok) {
                showFlash("Course assigned successfully!", "success");
            } else {
                showFlash(data.message || "Assignment failed", "error");
            }
        } catch (err) {
            console.error(err);
            showFlash("Server error", "error");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <p className="text-gray-600 mt-2">
                        Manage courses, users, and track platform statistics.
                    </p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            Total Users
                        </h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">
                            {stats.totalUsers}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            Active Users
                        </h3>
                        <p className="text-3xl font-bold text-green-600 mt-2">
                            {stats.activeUsers}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            Total Courses
                        </h3>
                        <p className="text-3xl font-bold text-blue-600 mt-2">
                            {courses.length}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-500 uppercase">
                            Active Enrollments
                        </h3>
                        <p className="text-3xl font-bold text-purple-600 mt-2">
                            {stats.activeEnrollments}
                        </p>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Upload Course Section */}
                    <section className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">
                            Upload New Course
                        </h2>
                        <form onSubmit={handleUpload} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Course Title
                                </label>
                                <input
                                    type="text"
                                    value={uploadTitle}
                                    onChange={(e) => setUploadTitle(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Description
                                </label>
                                <textarea
                                    value={uploadDesc}
                                    onChange={(e) => setUploadDesc(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                                    rows="3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    SCORM Package (Zip)
                                </label>
                                <input
                                    type="file"
                                    onChange={(e) => setUploadFile(e.target.files[0])}
                                    accept=".zip,.rar,.7z"
                                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
                            >
                                Upload Course
                            </button>
                        </form>
                    </section>

                    {/* Assign Course Section */}
                    <section className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">
                            Assign Course to User
                        </h2>
                        <form onSubmit={handleAssign} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Select User
                                </label>
                                <select
                                    value={selectedUser}
                                    onChange={(e) => setSelectedUser(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 bg-white"
                                    required
                                >
                                    <option value="">-- Select User --</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name} ({user.email})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Select Course
                                </label>
                                <select
                                    value={selectedCourse}
                                    onChange={(e) => setSelectedCourse(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 bg-white"
                                    required
                                >
                                    <option value="">-- Select Course --</option>
                                    {courses.map((course) => (
                                        <option key={course.id} value={course.id}>
                                            {course.title}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
                            >
                                Assign Course
                            </button>
                        </form>
                    </section>
                </div>

                {/* User List Section */}
                <section className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">
                        Registered Users
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Joined
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Role
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {user.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {user.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                                            {user.role}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AdminDashboard;
