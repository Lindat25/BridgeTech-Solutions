import React, { useState } from 'react';

// Main App component that renders the navigation bar
export default function App() {
  const [isOpen, setIsOpen] = useState(false); // State to manage mobile menu visibility

  // Tailwind CSS classes for consistent styling
  const navLinkClasses =
    'block md:inline-block px-4 py-2 text-white hover:bg-yellow-400 hover:text-blue-900 rounded-md transition duration-300 ease-in-out font-medium';
  const buttonClasses =
    'w-full md:w-auto px-6 py-2 rounded-full font-bold text-blue-900 transition duration-300 ease-in-out shadow-md hover:shadow-lg';

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased">
      <header className="bg-blue-800 shadow-lg p-4 md:px-8 fixed top-0 left-0 w-full z-50">
        <nav className="container mx-auto flex items-center justify-between relative">
          {/* Left: Logo */}
          <div className="flex-shrink-0 text-white">
            <span className="font-extrabold text-2xl tracking-tight text-yellow-400">
              BridgeTech Solutions
            </span>
          </div>

          {/* Center: Nav Links */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-6">
            <a href="#home" className={navLinkClasses}>
              Home
            </a>
            <a href="#about-us" className={navLinkClasses}>
              About Us
            </a>
            <a href="#services" className={navLinkClasses}>
              Services
            </a>
            <a href="#contact-us" className={navLinkClasses}>
              Contact Us
            </a>
          </div>

          {/* Right: Buttons */}
          <div className="hidden md:flex space-x-4">
            <button className={`${buttonClasses} bg-yellow-400 hover:bg-yellow-500`}>
              Register
            </button>
            <button className={`${buttonClasses} bg-white hover:bg-gray-200`}>
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="block md:hidden ml-auto">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center px-3 py-2 border rounded text-yellow-400 border-yellow-400 hover:text-white hover:border-white"
            >
              <svg
                className="fill-current h-3 w-3"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Menu</title>
                <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Links */}
        {isOpen && (
          <div className="md:hidden mt-2 space-y-2">
            <a href="#home" className={navLinkClasses}>
              Home
            </a>
            <a href="#about-us" className={navLinkClasses}>
              About Us
            </a>
            <a href="#services" className={navLinkClasses}>
              Services
            </a>
            <a href="#contact-us" className={navLinkClasses}>
              Contact Us
            </a>
            <button className={`${buttonClasses} bg-yellow-400 hover:bg-yellow-500 w-full`}>
              Register
            </button>
            <button className={`${buttonClasses} bg-white hover:bg-gray-200 w-full`}>
              Login
            </button>
          </div>
        )}
      </header>

      {/* Main content area (placeholder) */}
      <main className="container mx-auto p-8 text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">Welcome to CodeCrafters Academy!</h1>
        <p className="text-lg text-gray-700">
          Your journey to becoming a coding master starts here.
        </p>
        <div className="mt-12 p-8 bg-white rounded-lg shadow-md">
          <h2 id="home" className="text-3xl font-semibold text-blue-700 mb-4">
            Home Section
          </h2>
          <p className="text-gray-600">This is the home section content.</p>
        </div>
        <div className="mt-8 p-8 bg-white rounded-lg shadow-md">
          <h2 id="about-us" className="text-3xl font-semibold text-blue-700 mb-4">
            About Us Section
          </h2>
          <p className="text-gray-600">Learn more about our mission and values.</p>
        </div>
        <div className="mt-8 p-8 bg-white rounded-lg shadow-md">
          <h2 id="services" className="text-3xl font-semibold text-blue-700 mb-4">
            Services Section
          </h2>
          <p className="text-gray-600">Explore our comprehensive coding programs.</p>
        </div>
        <div className="mt-8 p-8 bg-white rounded-lg shadow-md">
          <h2 id="contact-us" className="text-3xl font-semibold text-blue-700 mb-4">
            Contact Us Section
          </h2>
          <p className="text-gray-600">Get in touch with us today!</p>
        </div>
      </main>
    </div>
  );
}
