import React, { useState, useEffect } from 'react';
import logo from '../assets/Logo.png';

export default function Navbar() {
  const [sidebar, setSidebar] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const openSidebar = () => {
    setSidebar(!sidebar);
  };


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-amber-200 shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="relative flex h-20 items-center justify-around transition-all duration-300">
        <div className="flex items-center justify-around md:justify-between md:w-[88%] lg:w-[83%] xl:w-[87%]">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="Your Company" className="h-8 w-auto" />
          </div>

          {/* Links */}
          <div className="hidden sm:ml-5 md:block">
            <div className="flex sm:space-x-1 md:space-x-1">
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-black"
              >
                Destinations
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-black"
              >
                Hotels
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-black"
              >
                Flights
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-black"
              >
                Bookings
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-black"
              >
                Login
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-black"
              >
                Signup
              </a>
              <select>
                <option>EN</option>
                <option>CH</option>
                <option>UR</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="border rounded-xl flex items-center md:hidden">
          <button
            onClick={openSidebar}
            type="button"
            className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="size-6"
            >
              {sidebar ? (
                <path
                  d="M6 18 18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Sidebar */}
        <div
          style={{ position: 'absolute', overflow: 'hidden' }}
          className={`${sidebar ? 'leftside' : 'left'}`}
        >
          <ul className="ml-[12%] text-md font-semibold">
            <li className="h-12 flex items-center">
              <a href="#">Destinations</a>
            </li>
            <li className="h-12 flex items-center">
              <a href="#">Hotels</a>
            </li>
            <li className="h-12 flex items-center">
              <a href="#">Flights</a>
            </li>
            <li className="h-12 flex items-center">
              <a href="#">Bookings</a>
            </li>
            <li className="h-12 flex items-center">
              <a href="#">Login</a>
            </li>
            <li className="h-12 flex items-center">
              <a href="#">Signup</a>
            </li>
          </ul>
          <select className="ml-[12%] mb-4">
            <option>EN</option>
            <option>CH</option>
            <option>UR</option>
          </select>
        </div>
      </div>
    </nav>
  );
}
