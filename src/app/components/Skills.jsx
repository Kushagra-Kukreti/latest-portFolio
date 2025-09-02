import React from 'react'

function Skills() {
  return (
     <section id="skills" className="min-h-screen flex flex-col items-center justify-center p-10">
        <h2 className="text-4xl font-bold mb-8">Skills & Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["React", "Next.js", "TailwindCSS", "JavaScript", "TypeScript", "Node.js", "Git", "REST APIs"].map((skill, index) => (
            <div
              key={index}
              className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md text-center 
                        text-gray-800 dark:text-gray-200
                        transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>
  )
}

export default Skills