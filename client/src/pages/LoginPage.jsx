import React, { useState } from "react";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";
import { Link, useNavigate } from "react-router-dom";

import API_URL from "../config.js";

const LoginPage = () => {
  const { showFlash } = useFlashMessage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        showFlash("Login successful!", "success");

        if (data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/dashboard"); // User dashboard
        }
      } else {
        showFlash(data.message || "Login failed", "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showFlash("Server error. Please try again later.", "error");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10 mt-12">
      {/* Login Card */}
      <div className="
        bg-white/90 backdrop-blur-xl 
        rounded-2xl shadow-2xl 
        p-6 sm:p-8 lg:p-10 
        w-full max-w-md 
        border border-gray-200
      ">

        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-1">
          Welcome Back
        </h2>

        <p className="text-gray-600 text-center mb-6 text-base">
          Log in to your LMS account.
        </p>

        <form className="flex flex-col" onSubmit={handleLogin}>
          <label className="text-gray-700 font-semibold mb-1 mt-3">
            Email or Username
          </label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="user@biglanguage.com"
            required
            className="
              border border-gray-300 
              rounded-lg 
              p-3 mb-4 w-full 
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          />

          <label className="text-gray-700 font-semibold mb-1 mt-3">
            Role
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="
              border border-gray-300 
              rounded-lg 
              p-3 mb-4 w-full 
              focus:outline-none focus:ring-2 focus:ring-blue-400
              bg-white
            "
          >
            <option value="user">Student</option>
            <option value="admin">Trainer (Admin)</option>
          </select>

          <label className="text-gray-700 font-semibold mb-1 mt-3">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="********"
            required
            className="
              border border-gray-300 
              rounded-lg 
              p-3 mb-4 w-full
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          />

          <div className="flex justify-between items-center mb-5">
            <label className="flex items-center text-gray-600 text-sm">
              <input type="checkbox" className="w-4 h-4 mr-2" />
              Remember me
            </label>

            <button
              type="button"
              className="text-blue-600 font-semibold text-sm hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="
              w-full bg-blue-500 hover:bg-blue-600 
              text-white font-bold py-3 
              rounded-lg transition shadow-md
            "
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
