import { Github, Linkedin, Mail } from "lucide-react";
import React from "react";
import { links } from "../config";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center p-10"
      aria-labelledby="contact-heading"
    >
      {/* ✅ Semantic heading */}
      <h2 id="contact-heading" className="text-4xl font-bold mb-8">
        Contact Me
      </h2>

      {/* ✅ Accessible form with labels */}
      <form
        className="w-full max-w-lg bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-md"
        action={`mailto:${links.mail}`}
        method="POST"
        encType="text/plain"
      >
        <label htmlFor="name" className="sr-only">
          Your Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your Name"
          required
          className="w-full p-3 mb-4 rounded-md border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />

        <label htmlFor="email" className="sr-only">
          Your Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full p-3 mb-4 rounded-md border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />

        <label htmlFor="message" className="sr-only">
          Your Message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Your Message"
          required
          className="w-full p-3 mb-4 rounded-md border h-32 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        ></textarea>

        <button
          type="submit"
          className="w-full p-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>

      {/* ✅ Social links with labels for SEO + accessibility */}
      <div className="flex gap-6 mt-6 text-gray-700 dark:text-gray-300">
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my GitHub profile"
          className="hover:text-blue-500"
        >
          <Github size={28} />
        </a>

        <a
          href={links.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my LinkedIn profile"
          className="hover:text-blue-500"
        >
          <Linkedin size={28} />
        </a>

        <a
          href={`mailto:${links.mail}`}
          aria-label="Send me an email"
          className="hover:text-blue-500"
        >
          <Mail size={28} />
        </a>
      </div>
    </section>
  );
}

export default Contact;
