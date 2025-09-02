import React from 'react'

function Projects() {
  return (
    <section id="projects" className="min-h-screen flex flex-col items-center justify-center p-10">
        <h2 className="text-4xl font-bold mb-8">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">Project 1</h3>
            <p className="text-gray-700 dark:text-gray-300">Short description of the project. Tech stack used.</p>
          </div>
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">Project 2</h3>
            <p className="text-gray-700 dark:text-gray-300">Short description of the project. Tech stack used.</p>
          </div>
        </div>
      </section>
  )
}

export default Projects