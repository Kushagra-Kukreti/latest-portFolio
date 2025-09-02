import React from "react";

function Footer() {
  return (
    <footer
      className="text-center py-6 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
      role="contentinfo"
    >
      <p className="text-sm">
        © {new Date().getFullYear()} <strong>Kushagra Kukreti</strong>. All
        rights reserved.
      </p>

      <p className="mt-2">
        Contact:{" "}
        <a
          href="mailto:kukretikushagra@gmail.com"
          className="text-blue-600 hover:underline"
          aria-label="Email Kushagra Kukreti"
        >
          kukretikushagra@gmail.com
        </a>
      </p>
    </footer>
  );
}

export default Footer;
