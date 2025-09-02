import React from 'react'

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio built with React, Tailwind CSS, and Framer Motion for animations.",
    link: "https://your-portfolio-link.com",
    github: "https://github.com/yourusername/portfolio",
  },
  {
    title: "Chat Application",
    description: "Real-time chat app using MERN stack, WebSocket, and JWT authentication.",
    link: "https://chat-app-demo.com",
    github: "https://github.com/yourusername/chat-app",
  },
]

function Projects() {
  return (
    <section id="projects" className="min-h-screen flex flex-col items-center justify-center p-10">
      <h2 className="text-4xl font-bold mb-8">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105"
          >
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
              {project.title}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {project.description}
            </p>
            <div className="flex gap-4">
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-blue-600 hover:underline"
              >
                Live Demo
              </a>
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-600 dark:text-gray-300 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
