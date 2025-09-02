"use client";
import { useState } from "react";
import { About, Footer, NavBar, Projects, Skills, Contact } from "./components";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={
        darkMode ? "dark bg-gray-900 text-gray-100" : "bg-white text-gray-900"
      }
    >
      <NavBar setDarkMode={setDarkMode} darkMode={darkMode} />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
