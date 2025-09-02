"use client";
import { useState } from "react";
import Head from "next/head";
import {
  About,
  Footer,
  NavBar,
  Projects,
  Skills,
  Contact,
} from "./components";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <>
      {/* ✅ SEO Metadata */}
      <Head>
        <title>Kushagra Kukreti | Frontend Engineer Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Kushagra Kukreti, a Frontend Engineer skilled in React.js, Next.js, and JavaScript. Explore projects, skills, and ways to connect."
        />
        <meta
          name="keywords"
          content="Frontend Engineer, React.js Developer, Next.js Portfolio, JavaScript, Web Developer, SEO Friendly Website"
        />
        <meta name="author" content="Kushagra Kukreti" />

        {/* ✅ Open Graph (Social Media Preview) */}
        <meta property="og:title" content="Kushagra Kukreti | Frontend Engineer" />
        <meta
          property="og:description"
          content="Explore my portfolio showcasing skills, projects, and contact details."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-website.com" />
        <meta property="og:image" content="https://your-website.com/preview.png" />

        {/* ✅ Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kushagra Kukreti | Frontend Engineer" />
        <meta
          name="twitter:description"
          content="Frontend Engineer portfolio showcasing React.js, Next.js, and JavaScript expertise."
        />
        <meta name="twitter:image" content="https://your-website.com/preview.png" />

        {/* ✅ Mobile & Indexing */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://your-website.com" />

        {/* ✅ Structured Data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Kushagra Kukreti",
              jobTitle: "Frontend Engineer",
              url: "https://your-website.com",
              sameAs: [
                "https://www.linkedin.com/in/yourprofile",
                "https://github.com/yourgithub",
              ],
            }),
          }}
        />
      </Head>

      {/* ✅ Dark Mode Wrapper */}
      <div
        className={
          darkMode
            ? "dark bg-gray-900 text-gray-100"
            : "bg-white text-gray-900"
        }
      >
        <NavBar setDarkMode={setDarkMode} darkMode={darkMode} />
        <main>
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
