/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        hamster: {
          "0%, 100%": { transform: "rotate(4deg)" },
          "50%": { transform: "rotate(-8deg)" },
        },
        hamsterHead: {
          "0%, 100%": { transform: "rotate(10deg)" },
          "50%": { transform: "rotate(-10deg)" },
        },
        hamsterEye: {
          "0%, 90%": { transform: "scaleY(1)" },
          "95%": { transform: "scaleY(0.1)" },
        },
        hamsterEar: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(20deg)" },
        },
        hamsterBody: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(0.2em)" },
        },
        hamsterFRLimb: {
          "0%, 100%": { transform: "rotate(30deg)" },
          "50%": { transform: "rotate(-30deg)" },
        },
        hamsterFLLimb: {
          "0%, 100%": { transform: "rotate(-30deg)" },
          "50%": { transform: "rotate(30deg)" },
        },
        hamsterBRLimb: {
          "0%, 100%": { transform: "rotate(-20deg)" },
          "50%": { transform: "rotate(20deg)" },
        },
        hamsterBLLimb: {
          "0%, 100%": { transform: "rotate(20deg)" },
          "50%": { transform: "rotate(-20deg)" },
        },
        hamsterTail: {
          "0%, 100%": { transform: "rotate(10deg)" },
          "50%": { transform: "rotate(-10deg)" },
        },
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        hamster: "hamster 1s infinite ease-in-out",
        hamsterHead: "hamsterHead 1s infinite ease-in-out",
        hamsterEye: "hamsterEye 1s infinite",
        hamsterEar: "hamsterEar 1s infinite ease-in-out",
        hamsterBody: "hamsterBody 1s infinite ease-in-out",
        hamsterFRLimb: "hamsterFRLimb 1s infinite linear",
        hamsterFLLimb: "hamsterFLLimb 1s infinite linear",
        hamsterBRLimb: "hamsterBRLimb 1s infinite linear",
        hamsterBLLimb: "hamsterBLLimb 1s infinite linear",
        hamsterTail: "hamsterTail 1s infinite linear",
        fadeIn: "fadeIn 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
}
