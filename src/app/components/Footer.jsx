import React from 'react'

function Footer() {
  return (
    <footer className="text-center py-6 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
      <p>
        © {new Date().getFullYear()} Kushagra Kukreti. All rights reserved. | 
        <a 
          href="mailto:kukretikushagra@gmail.com" 
          className="text-blue-600 hover:underline ml-1"
        >
          kukretikushagra@gmail.com
        </a>
      </p>
    </footer>
  )
}

export default Footer
