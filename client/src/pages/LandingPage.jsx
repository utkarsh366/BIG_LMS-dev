import React from "react";
import "./css/Animated.css";
import ImageSlider from "../components/ImageSlider";
import { useFlashMessage } from "../utils/useFlashMessage.jsx";

import FullStackImage from "../assets/Full-Stack.jpg";
import uiuxdesign from "../assets/UI-UX_Design.jpg";
import DigitalMarketing from "../assets/digital-marketing.jpg";
import LearnAnythingBackground from "../assets/learn-anything-bg.jpg";

import slide1 from "../assets/hero-slide-1.jpg";
import slide2 from "../assets/hero-slide-2.jpg";
import slide3 from "../assets/hero-slide-3.jpg";
import slide4 from "../assets/hero-slide-4.jpg";
import { Link } from "react-router-dom";

const sliderImages = [slide1, slide2, slide3, slide4];

const LandingPage = () => {
  const { showFlash } = useFlashMessage();

  const handleEnroll = () =>
    showFlash("This feature is not available right now!", "info");

  const popularCourses = [
    {
      title: "Master Full-Stack Web Development",
      description:
        "Learn to build dynamic websites and applications using HTML, CSS, JS, React, and Node.",
      image: FullStackImage,
      ctaText: "Learn More",
    },
    {
      title: "UI/UX Design Fundamentals",
      description:
        "Understand user experience and modern UI design with tools like Figma.",
      image: uiuxdesign,
      ctaText: "Explore Skills",
    },
    {
      title: "Advanced Digital Marketing",
      description:
        "Master SEO, social media strategy, paid ads, automation and analytics.",
      image: DigitalMarketing,
      ctaText: "Start Learning",
    },
  ];

  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="w-full h-[85vh] mt-[70px] overflow-hidden">
        <div className="w-full h-full rounded-xl overflow-hidden">
          <ImageSlider images={sliderImages} />
        </div>
      </section>

      {/* BIG LANGUAGE SOLUTION */}
      <section className="py-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold">
            <span className="text-red-600">BIG</span>{" "}
            <span className="text-gray-900">Language Solution</span>
          </h1>

          <p className="mt-3 text-gray-600 text-lg md:text-xl">
            Empowering learning with modern solutions.
          </p>
        </div>
      </section>

      {/* LEARN ANYTIME ANYWHERE */}
      <section
        className="text-center py-16 px-6"
        style={{
          backgroundImage: `url(${LearnAnythingBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Learn Anytime, Anywhere
        </h1>

        <p className="mt-4 text-lg text-gray-800 max-w-2xl mx-auto">
          Unlock your potential with flexible online courses from experts.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <Link to="/signup">
            <button className="px-6 py-3 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition">
              Get Started
            </button>
          </Link>

          <button
            onClick={handleEnroll}
            className="px-6 py-3 border border-blue-500 text-blue-600 rounded-md shadow-md hover:bg-blue-50 transition"
          >
            Browse Courses
          </button>
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="px-6 lg:px-10 py-20 bg-gray-50">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
          Popular Courses
        </h2>

        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          {popularCourses.map((course, i) => (
            <div
              key={i}
              className={`flex flex-col lg:flex-row items-center gap-10 p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition
              ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Image */}
              <div className="w-full lg:w-[40%]">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-[260px] object-cover rounded-xl shadow-md"
                />
              </div>

              {/* Info */}
              <div className="w-full lg:w-[60%] text-center lg:text-left space-y-4">
                <h3 className="text-3xl font-extrabold">{course.title}</h3>
                <p className="text-gray-600">{course.description}</p>

                <button
                  onClick={handleEnroll}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                >
                  {course.ctaText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
