// src/components/Header.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses =
    "block md:inline-block px-4 py-2 text-white hover:bg-yellow-400 hover:text-blue-900 rounded-md transition duration-300 ease-in-out font-medium";
  const buttonClasses =
    "w-full md:w-auto px-6 py-2 rounded-full font-bold text-blue-900 transition duration-300 ease-in-out shadow-md hover:shadow-lg";

  return (
    <header className="bg-blue-800 shadow-lg p-4 md:px-8 fixed top-0 left-0 w-full z-50">
      <nav className="container mx-auto flex items-center justify-between relative">
        {/* Left: Logo */}
        <div className="flex-shrink-0 text-white">
          <Link to="/" className="font-extrabold text-2xl tracking-tight text-yellow-400">
            BridgeTech Solutions
          </Link>
        </div>

        {/* Center: Nav Links */}
        <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-6">
          <Link to="/" className={navLinkClasses}>Home</Link>
          <Link to="/about" className={navLinkClasses}>About Us</Link>
          <Link to="/services" className={navLinkClasses}>Services</Link>
          <Link to="/contact-us" className={navLinkClasses}>Contact Us</Link>
        </div>

        {/* Right: Buttons */}
        <div className="hidden md:flex space-x-4">
          <Link to="/register">
            <button className={`${buttonClasses} bg-yellow-400 hover:bg-yellow-500`}>Register</button>
          </Link>
          <Link to="/login">
            <button className={`${buttonClasses} bg-white hover:bg-gray-200`}>Login</button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="block md:hidden ml-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center px-3 py-2 border rounded text-yellow-400 border-yellow-400 hover:text-white hover:border-white"
          >
            <svg className="fill-current h-3 w-3" viewBox="0 0 20 20">
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 space-y-2">
          <Link to="/" className={navLinkClasses}>Home</Link>
          <Link to="/about" className={navLinkClasses}>About Us</Link>
          <Link to="/services" className={navLinkClasses}>Services</Link>
          <Link to="/contact-us" className={navLinkClasses}>Contact Us</Link>
          <Link to="/register">
            <button className={`${buttonClasses} bg-yellow-400 hover:bg-yellow-500 w-full`}>Register</button>
          </Link>
          <Link to="/login">
            <button className={`${buttonClasses} bg-white hover:bg-gray-200 w-full`}>Login</button>
          </Link>
        </div>
      )}
    </header>
  );
}
