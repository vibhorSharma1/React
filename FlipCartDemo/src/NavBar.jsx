import React, { useEffect, useState } from "react";
import { GiLion } from "react-icons/gi";
import { FaSearch, FaToggleOn, FaToggleOff } from "react-icons/fa";

function NavBar() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className="w-screen min-h-screen flex flex-col bg-gradient-to-t from-zinc-500 via-neutral-600 to-zinc-700 dark:from-cyan-400 dark:via-cyan-500 dark:to-cyan-600">
      <header className="h-20 w-full shadow-2xl bg-black dark:bg-blue-950 flex justify-between items-center px-8 md:px-20">
        {/* Logo */}
        <div className="text-white text-5xl md:text-6xl">
          <GiLion />
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2">
          <input
            type="search"
            placeholder="Search..."
            className="border border-white/40 bg-transparent text-white placeholder-white/70 px-4 py-1.5 rounded-3xl focus:outline-none w-40 sm:w-56 md:w-72"
          />
          <FaSearch className="text-white text-xl cursor-pointer" />
        </div>

        {/* Navigation Links */}
        <nav className="hidden sm:flex gap-6 md:gap-10 text-white text-lg md:text-2xl">
          <a href="#" className="hover:text-cyan-300 transition">
            Home
          </a>
          <a href="#" className="hover:text-cyan-300 transition">
            About Us
          </a>
          <a href="#" className="hover:text-cyan-300 transition">
            Contact Us
          </a>
        </nav>

        {/* Theme Toggle */}
        <div
          className="text-white text-3xl cursor-pointer ml-4"
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          {isDarkMode ? <FaToggleOn /> : <FaToggleOff />}
        </div>
      </header>
    </div>
  );
}

export default NavBar;
