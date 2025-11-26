import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import CourseDetails from '../utils/courseDetailsData.jsx';
import manIcon from '../assets/man-icon.png';
import womanIcon from '../assets/woman-icon.png';

const CourseDetailsPage = () => {
  // Read slug from the route param (we use `/course-details/:slug`).
  const { slug } = useParams();

  // `CourseDetails` is an object keyed by course name — convert to array for lookup.
  const courses = Object.values(CourseDetails);

  // Find by slug which is used in links (`/course-details/${c.slug}`)
  const course = courses.find((c) => c.slug === slug);
  const learnerIcon = course && (course.learnerGender === "Male" || course.learnergender === "Male") ? manIcon : womanIcon;

  if (!course) {
    return <h1 className="text-center mt-10 text-xl">Course Not Found</h1>;
  }

  const location = useLocation();
  const base = location.pathname.split("/")[1]; 

  // Star Rating Component
  const StarRating = ({ rating, reviews }) => (
    <div className="flex items-center text-sm text-gray-700">
      <div className="flex text-yellow-500 mr-2">
        {Array(5).fill().map((_, i) => (
          <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.05a1 1 0 00-.363 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.817-2.05a1 1 0 00-1.175 0l-2.817 2.05c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.363-1.118l-2.817-2.05c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="font-semibold text-gray-800">{rating}</span>
      <span className="ml-1 text-gray-500">({reviews} ratings)</span>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-gray-50 font-sans">

      {/* --- Course Header --- */}
      <header className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {course.heading}
        </h1>

        <p className="text-lg text-gray-600 mb-4">
          {course.subheading}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center">

            {/* Instructor Icon */}
            <img 
              src={learnerIcon} 
              alt={course.learnerName}
              className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 mr-4"
            />

            {/* Instructor Info */}
            <div>
              <p className="text-base font-semibold text-gray-800">{course.learnerName}</p>
              <p className="text-sm text-gray-500">{course.learnerRole}</p>
              <StarRating rating={course.rating} reviews={course.reviews} />
            </div>
          </div>

          <Link to={`/${base}/watch/${course.slug}`}>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md shadow-lg transition">
                Enroll Now
            </button>
          </Link>
        </div>
      </header>

      {/* --- Tabs --- */}
      <div className="flex border-b border-gray-200 mb-8 bg-white rounded-t-lg">
        <div className="py-3 px-6 text-blue-600 font-semibold border-b-2 border-blue-600">
          Course Description
        </div>
        <div className="py-3 px-6 text-gray-600 hover:text-gray-800 cursor-pointer">
          Syllabus
        </div>
        <div className="py-3 px-6 text-gray-600 hover:text-gray-800 cursor-pointer">
          Student Reviews
        </div>
      </div>

      {/* --- Course Content --- */}
      <div className="bg-white shadow-md rounded-lg p-6">

        {/* About Course */}
        <section className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">About This Course</h2>
          <p className="text-gray-700 leading-relaxed">
            {course.aboutCourse}
          </p>
        </section>

        {/* What You'll Learn */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">What You'll Learn</h2>
          <ul className="space-y-3">
            {course.whatYoullLearn.map((item, index) => (
              <li key={index} className="flex items-start text-gray-700">
                <span className="w-2 h-2 rounded-full bg-gray-600 mt-1.5 mr-3"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

    </div>
  );
};

export default CourseDetailsPage;
