import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

const PublicFooter = () => {
  return (
    <footer className="bg-white h-full w-full border-t-2 mt-5">
      <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
        <div className="relative lg:col-span-2 h-full">
          <img
            src="https://images.unsplash.com/photo-1642370324100-324b21fab3a9?auto=format&fit=crop&q=80&w=1160"
            alt="Footer Visual"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="px-6 py-10 lg:col-span-3 lg:px-10 h-full overflow-y-auto">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <p>
                <span className="text-xs tracking-wide text-gray-500 uppercase">
                  Call us
                </span>

                <a
                  href="#"
                  className="block text-2xl font-medium text-gray-900 hover:opacity-75 sm:text-3xl"
                >
                  0123456789
                </a>
              </p>

              <ul className="mt-6 space-y-1 text-sm text-gray-700">
                <li>Monday–Friday: 10am - 5pm</li>
                <li>Weekend: 10am - 3pm</li>
              </ul>

              <div className="mt-6 flex gap-5 text-gray-700 text-3xl">
                <a href="#" className="hover:opacity-75">
                  <FaFacebookSquare />
                </a>
                <a href="#" className="hover:opacity-75">
                  <FaSquareInstagram />
                </a>
                <a href="#" className="hover:opacity-75">
                  <FaTwitter />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-medium text-gray-900">Services</p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a href="#" className="hover:underline">
                      1on1 Coaching
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Company Review
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Accounts Review
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      HR Consulting
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      SEO Optimisation
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-gray-900">Company</p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a href="#" className="hover:underline">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Meet the Team
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Accounts Review
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-200 pt-6">
            <div className="sm:flex sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-4 text-xs text-gray-500">
                <li>
                  <a href="#" className="hover:underline">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Privacy Policy
                  </a>
                </li>
              </ul>

              <p className="mt-6 sm:mt-0 text-xs text-gray-500">
                © 2022. Big Language. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
