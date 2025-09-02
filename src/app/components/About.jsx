import React from "react";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 p-10"
      aria-labelledby="about-heading"
    >
      {/* ✅ Profile Image with descriptive alt text */}
      <div className="w-60 h-60 rounded-full overflow-hidden shadow-lg">
        <img
          src="/portfolioImage.jpeg"
          alt="Kushagra Kukreti - FullStack Engineer"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* ✅ About Content */}
      <div className="max-w-2xl text-center md:text-left">
        <h2 id="about-heading" className="text-4xl font-bold mb-4">
          About Me
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          Hi, I’m <strong>Kushagra Kukreti</strong>, a passionate{" "}
          <span className="font-semibold">FullStack Engineer</span> skilled in
          building scalable and user-friendly web applications. I love solving
          complex problems, optimizing performance, and crafting elegant digital
          experiences with technologies like{" "}
          <span className="font-semibold">React.js, Next.js, and Node.js</span>.
        </p>
      </div>
    </section>
  );
}

export default About;
