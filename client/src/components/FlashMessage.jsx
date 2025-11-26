import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom"; // optional, remove if not using react-router
import infoIcon from "../assets/info-icon.png";

const FlashMessage = ({ data, hideFlash, duration = 4000 }) => {
  const { message, type = "info", link, buttonText } = data || {};
  const [progress, setProgress] = useState(100); // percent
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);
  const startedAtRef = useRef(null);
  const remainingRef = useRef(duration);
  const typeStyles = {
    success: {
      container: "bg-green-50 text-green-800",
      btn: "bg-green-600 text-white hover:bg-green-700",
      progress: "bg-green-600",
    },
    info: {
      container: "bg-blue-50 text-blue-900",
      btn: "bg-blue-600 text-white hover:bg-blue-700",
      progress: "bg-blue-600",
    },
    warning: {
      container: "bg-yellow-50 text-yellow-900",
      btn: "bg-yellow-600 text-white hover:bg-yellow-700",
      progress: "bg-yellow-600",
    },
    error: {
      container: "bg-red-50 text-red-900",
      btn: "bg-red-600 text-white hover:bg-red-700",
      progress: "bg-red-600",
    },
  };

  const styles = typeStyles[type] || typeStyles.info;
  useEffect(() => {
    if (duration <= 0) return;

    startedAtRef.current = Date.now();
    const tick = 50; // ms
    const decrementPerTick = (tick / duration) * 100;

    intervalRef.current = setInterval(() => {
      if (paused) return;
      setProgress((prev) => {
        const next = prev - decrementPerTick;
        if (next <= 0) {
          clearInterval(intervalRef.current);
          setTimeout(() => hideFlash && hideFlash(), 50);
          return 0;
        }
        return next;
      });
    }, tick);

    return () => clearInterval(intervalRef.current);
  }, [duration, paused, hideFlash]);
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);
  const handleMouseEnter = () => setPaused(true);
  const handleMouseLeave = () => setPaused(false);

  return (
    <div
      className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-sm mt-[6vh]`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="status"
      aria-live="polite"
    >
      <div
        className={`mx-4 md:mx-0 rounded-lg shadow-xl overflow-hidden border ${styles.container}`}
        style={{ borderColor: "rgba(0,0,0,0.04)" }}
      >
        <div className="flex items-start gap-3 p-4">
          <div className="flex-shrink-0 pt-1">
            {type === "success" && (
              <svg
                className="w-6 h-6 text-green-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {type === "info" && (
              <svg
                className="w-6 h-6 text-blue-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 9h2V7H9v2zm0 6h2v-4H9v4z" />
                <path
                  fillRule="evenodd"
                  d="M18 10A8 8 0 1110 2a8 8 0 018 8zm-8-6a6 6 0 100 12A6 6 0 0010 4z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {type === "warning" && (
              <svg
                className="w-6 h-6 text-yellow-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M8.257 3.099c.765-1.36 2.68-1.36 3.445 0l6.518 11.592A1.75 1.75 0 0116.518 17H3.482a1.75 1.75 0 01-1.702-2.309L8.257 3.1z" />
                <path d="M11 14h-2v-2h2v2zm0-4h-2V6h2v4z" />
              </svg>
            )}
            {type === "error" && (
              <svg
                className="w-6 h-6 text-red-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.68-1.36 3.445 0l6.518 11.592A1.75 1.75 0 0116.518 17H3.482a1.75 1.75 0 01-1.702-2.309L8.257 3.1zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-9a1 1 0 00-.993.883L9 5v4a1 1 0 001.993.117L11 9V5a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>

          <div className="flex-1 ">
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-medium mt-1">{message}</div>

              <div className="flex items-start gap-2">
                {link && buttonText && (
                  <Link
                    to={link}
                    className={`px-3 py-1 text-sm rounded-md ${styles.btn} shadow-sm`}
                    onClick={hideFlash}
                  >
                    {buttonText}
                  </Link>
                )}

                <button
                  onClick={() => {
                    clearInterval(intervalRef.current);
                    hideFlash && hideFlash();
                  }}
                  className="p-1 rounded-md hover:bg-black/5 focus:outline-none"
                  aria-label="Close notification"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 bg-black/5 w-full">
          <div
            className={`h-1 ${styles.progress}`}
            style={{
              width: `${progress}%`,
              transition: "width 50ms linear",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default FlashMessage;
