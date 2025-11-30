import React, { useState } from "react";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config.js";

const SignUpPage = () => {
  const { showFlash } = useFlashMessage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showFlash("Passwords do not match!", "error");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        showFlash("Account created successfully! Please login.", "success");
        navigate("/login");
      } else {
        showFlash(data.message || "Sign up failed", "error");
      }
    } catch (error) {
      console.error("Signup error:", error);
      showFlash("Server error. Please try again later.", "error");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10 mt-12">
      {/* Sign Up Card */}
      <div className="
        bg-white/90 backdrop-blur-xl 
        rounded-2xl shadow-2xl 
        p-6 sm:p-8 lg:p-10 
        w-full max-w-md 
        border border-gray-200
      ">

        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-1">
          Create Account
        </h2>

        <p className="text-gray-600 text-center mb-6 text-base">
          Join our learning community today.
        </p>

        <form className="flex flex-col" onSubmit={handleSignUp}>
          <label className="text-gray-700 font-semibold mb-1 mt-3">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
            className="
              border border-gray-300 
              rounded-lg 
              p-3 mb-4 w-full 
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          />

          <label className="text-gray-700 font-semibold mb-1 mt-3">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="user@example.com"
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

          <label className="text-gray-700 font-semibold mb-1 mt-3">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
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

          <button
            type="submit"
            className="
              w-full bg-blue-500 hover:bg-blue-600 
              text-white font-bold py-3 
              rounded-lg transition shadow-md mt-4
            "
          >
            Sign Up
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Log In
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default SignUpPage;
