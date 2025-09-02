import React from "react";
import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiJavascript } from "react-icons/si";

function Skills() {
  const skills = [
    { name: "React", icon: <FaReact className="text-sky-500" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-500" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
    { name: "Git", icon: <FaGitAlt className="text-red-600" /> },
    { name: "REST APIs", icon: <span className="text-lg">🌐</span> },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col items-center justify-center p-10"
    >
      <h2 className="text-4xl font-bold mb-8">Skills & Tech Stack</h2>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <li
            key={index}
            className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md 
                       text-center flex flex-col items-center gap-2
                       text-gray-800 dark:text-gray-200
                       transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
          >
            <span className="text-3xl">{skill.icon}</span>
            <span className="text-lg font-medium">{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
