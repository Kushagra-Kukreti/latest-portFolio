import React from 'react'

function About() {
  return (
   <section id="about" className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 p-10">
        {/* Image Section */}
        <div className="w-60 h-60 rounded-full overflow-hidden shadow-lg">
          <img
            src={"./portfolioImage.jpeg"}
            alt="Your Profile"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Text Section */}
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            Hi, I’m Kushagra Kukreti, a passionate FullStack Engineer skilled in building scalable, 
            user-friendly web applications. I love solving problems and creating elegant 
            digital experiences.
          </p>
        </div>
      </section>
  )
}

export default About