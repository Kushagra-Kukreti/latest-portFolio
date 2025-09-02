import { Github, Linkedin, Mail } from 'lucide-react'
import React from 'react'
import { links } from '../config'

function Contact() {
  return (
    <section id="contact" className="min-h-screen flex flex-col items-center justify-center p-10">
        <h2 className="text-4xl font-bold mb-8">Contact Me</h2>
        <form className="w-full max-w-lg bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-md">
          <input type="text" placeholder="Your Name" className="w-full p-3 mb-4 rounded-md border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" />
          <input type="email" placeholder="Your Email" className="w-full p-3 mb-4 rounded-md border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" />
          <textarea placeholder="Your Message" className="w-full p-3 mb-4 rounded-md border h-32 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"></textarea>
          <button className="w-full p-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">Send</button>
        </form>
        <div className="flex gap-6 mt-6 text-gray-700 dark:text-gray-300">
          <a href={links.github} target="_blank" className="hover:text-blue-500"><Github size={28} /></a>
          <a href={links.linkedIn} target="_blank" className="hover:text-blue-500"><Linkedin size={28} /></a>
          <a href={`mailto:${links.mail}`} className="hover:text-blue-500"><Mail size={28} /></a>
        </div>
      </section>
  )
}

export default Contact