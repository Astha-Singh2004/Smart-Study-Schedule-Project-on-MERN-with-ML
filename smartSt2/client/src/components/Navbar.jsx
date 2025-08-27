import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  if (location.pathname === "/") return null;

  return (
    <nav
      className={`fixed top-0 left-0 w-full transition-all duration-300 ${
        scrolled ? "bg-blue-900 shadow-lg" : "bg-blue-800"
      } text-white z-50`}
    >
      <div className="container mx-auto flex justify-between items-center p-2">
        <Link to="/dashboard" className="font-bold text-xl md:px-2">
          StudyZen
        </Link>
        <button
          className="md:hidden text-white text-3xl focus:outline-none mr-10"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
        <div
          className={`absolute top-12 left-0 w-full bg-blue-900 md:bg-transparent md:static md:w-auto md:flex md:space-x-4 transition-all ${
            isOpen ? "block" : "hidden"
          }`}
        >
          <Link
            to="/dashboard"
            className="block md:inline-block py-2 hover:underline text-left md:text-center px-4 md:px-0"
          >
            Dashboard
          </Link>
          <Link
            to="/add-subject"
            className="block md:inline-block  py-2 hover:underline text-left md:text-center px-4 md:px-0"
          >
            Add Subject
          </Link>
          <Link
            to="/schedule"
            className="block md:inline-block py-2 hover:underline text-left md:text-center px-4 md:px-0"
          >
            Schedule
          </Link>
          {location.pathname.startsWith("/admin") ? (
            <Link
              to="/"
              className="block md:inline-block py-2 hover:underline text-left md:text-center px-4 md:px-0"
            >
              Logout
            </Link>
          ) : (
            <Link
              to="/"
              className="block md:inline-block  py-2 hover:underline text-left md:text-center px-4 md:px-0"
            >
              Logout
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
