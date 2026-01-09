import React from "react";
import { useNavigate } from "react-router-dom";
import AssessmentQuiz from "./AssessmentQuiz";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 w-full bg-gradient-to-b from-gray-900/95 via-gray-900/90 to-transparent backdrop-blur-xl transition-all duration-300 border-b border-gray-800/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => navigate("/")}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gray-900 px-5 py-3 rounded-2xl">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  MannSaathi
                </span>
              </div>
            </div>
            <span className="text-xs font-medium text-gray-400 hidden md:inline">
              Your Mental Wellness Partner
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => navigate("/")}
              className="px-5 py-2.5 text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium rounded-full hover:bg-gray-800/30"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/services")}
              className="px-5 py-2.5 text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium rounded-full hover:bg-gray-800/30"
            >
              Services
            </button>
            <button
              onClick={() => navigate("/assessment-quiz")}
              className="px-5 py-2.5 text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium rounded-full hover:bg-gray-800/30"
            >
              AssessmentQuiz
            </button>
            <button
              onClick={() => navigate("/about")}
              className="px-5 py-2.5 text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium rounded-full hover:bg-gray-800/30"
            >
              About
            </button>
          </div>

          {/* Auth Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2.5 text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium hidden md:block rounded-full hover:bg-gray-800/30"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/register")}
              className="relative px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full text-sm transition-all duration-300 overflow-hidden group hover:shadow-xl hover:shadow-blue-900/30 hover:scale-105"
            >
              <div className="absolute inset-0 w-0 bg-white/20 transition-all duration-300 group-hover:w-full rounded-full"></div>
              <span className="relative flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Get Started
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
// import { useNavigate } from "react-router-dom";

// function Navbar() {
//   const navigate = useNavigate();

//   return (
//     <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         <div className="flex items-center gap-10">
//           <h1
//             onClick={() => navigate("/")}
//             className="text-2xl font-bold text-red-600 cursor-pointer"
//           >
//             MannSaathi
//           </h1>

//           <div className="hidden md:flex gap-6 text-sm text-gray-300">
//             <button onClick={() => navigate("/text-chat")}>Text Chat</button>
//             <button onClick={() => navigate("/audio-chat")}>Audio Chat</button>
//             <button onClick={() => navigate("/video-chat")}>Video Chat</button>
//           </div>
//         </div>

//         <button
//           onClick={() => navigate("/register")}
//           className="bg-red-600 px-5 py-2 rounded text-white text-sm font-medium hover:bg-red-700 transition"
//         >
//           Create Account
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
