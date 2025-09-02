import { Moon, Sun } from "lucide-react";
import React from "react";

function NavBar({ setDarkMode, darkMode }) {
  const handleScroll = (e, section) => {
    e.preventDefault();
    document
      .getElementById(section)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const convertToCamelCase = (title) =>
    title[0].toUpperCase() + title.substring(1);

  const navItems = ["about", "skills", "projects", "contact"];

  return (
    <nav
      className="flex justify-between items-center p-6 shadow-md sticky top-0 bg-inherit z-50 backdrop-blur-xl"
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* ✅ Site Branding */}
      <h1 className="text-2xl font-bold">
        <a href="#about" aria-label="Go to About section">
          Kushagra Kukreti
        </a>
      </h1>

      {/* ✅ Navigation Links */}
      <div className="flex items-center gap-4">
        {navItems.map((section, index) => (
          <a
            key={index}
            href={`#${section}`}
            onClick={(e) => handleScroll(e, section)}
            className="hover:text-blue-600 cursor-pointer"
          >
            {convertToCamelCase(section)}
          </a>
        ))}

        {/* ✅ Dark Mode Toggle with accessible label */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 
                     hover:cursor-pointer transition-all duration-700 ease-in-out 
                     transform hover:scale-110"
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          <span className="transition-transform duration-500 ease-in-out block">
            {darkMode ? (
              <Sun className="rotate-180 transition-transform duration-500" />
            ) : (
              <Moon className="rotate-180 transition-transform duration-500" />
            )}
          </span>
        </button>
      </div>
    </nav>
  );
}

export default NavBar;
