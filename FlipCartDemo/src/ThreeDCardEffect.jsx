import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { LuVolleyball } from "react-icons/lu";

function ThreeDCardEffect() {
  return (
    <div className="w-screen h-screen bg-black flex justify-center items-center">
      <div className="relative inline-block group">
        {/* Glowing gradient blur effect */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600
                     rounded-lg blur-xl opacity-60
                     transition-opacity duration-1000 z-0
                     group-hover:opacity-100 group-hover:duration-100
                     animate-tilt"
        />
        {/* The button on top */}
        <button
          className="relative z-10 px-7 py-4 bg-black rounded-lg leading-none flex items-center select-none"
        >
          <span className="text-pink-600 pr-4 text-2xl">
            <LuVolleyball />
          </span>
          <span className="text-gray-100 pr-6">Linear Release 2025.04.10</span>
          <span className="text-indigo-400 flex items-center hover:text-white ">
            See what's new
            <FaArrowRight className="ml-2" />
          </span>
        </button>
      </div>
    </div>
  );
}

export default ThreeDCardEffect;
