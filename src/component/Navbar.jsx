import logo from "../assets/images/logo.png";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

 
  useEffect(() => {
    setOpen(false);
  }, [location]);

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="w-full bg-[#6C8971] text-white">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <p>TO CONTACT OUR RENTAL OR SALES TEAM</p>
          <span>+1 123-456-7890</span>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="bg-[#2f3e50] sticky top-0 z-50">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">

          {/* LOGO */}
          <img
            src={logo}
            alt="logo"
            className="w-28 sm:w-32 md:w-40 lg:w-48 h-auto object-contain cursor-pointer"
            onClick={() => handleNavigate("/")}
          />

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex gap-6 lg:gap-10 text-white font-medium text-sm lg:text-base">
            <li onClick={() => handleNavigate("/")} className="cursor-pointer hover:text-gray-300">Home</li>
            <li onClick={() => handleNavigate("/about")} className="cursor-pointer hover:text-gray-300">About Us</li>
            <li onClick={() => handleNavigate("/listings")} className="cursor-pointer hover:text-gray-300">Listings</li>
            <li onClick={() => handleNavigate("/services")} className="cursor-pointer hover:text-gray-300">Services</li>
            <li onClick={() => handleNavigate("/news")} className="cursor-pointer hover:text-gray-300">News</li>
          </ul>

          {/* DESKTOP BUTTON */}
          <button
            onClick={() => handleNavigate("/contact")}
            className="hidden md:block bg-white text-black px-4 lg:px-6 py-1.5 lg:py-2 rounded-md text-sm lg:text-base hover:bg-gray-200 transition"
          >
            Contact Us
          </button>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-3xl"
          >
            {open ? "✕" : "☰"}
          </button>

        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-[500px]" : "max-h-0"
          }`}
        >
          <div className="bg-[#2f3e50] container mx-auto px-6 pb-6">

            <ul className="flex flex-col gap-4 text-white text-base">

              <li onClick={() => handleNavigate("/")}>Home</li>
              <li onClick={() => handleNavigate("/about")}>About Us</li>
              <li onClick={() => handleNavigate("/listings")}>Listings</li>
              <li onClick={() => handleNavigate("/services")}>Services</li>
              <li onClick={() => handleNavigate("/news")}>News</li>

            </ul>

            <button 
              onClick={() => handleNavigate("/contact")}
              className="mt-5 bg-white text-black px-4 py-2 rounded w-full text-sm"
            >
              Contact Us
            </button>

          </div>
        </div>

      </nav>
    </>
  );
}