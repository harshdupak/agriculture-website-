import logo from "../assets/images/logo.png";
import mail from "../assets/images/icon1.png";
import fb from "../assets/images/icon1.png";
import tw from "../assets/images/icon1.png";
import ig from "../assets/images/icon1.png";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function Footer() {

  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 Smooth scroll when route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  const handleNav = (path) => {
    navigate(path);
  };

  return (
    <>
      {/* NEWSLETTER */}
      <section className="bg-[#f4f6f3] py-12 sm:py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-10">

          {/* LEFT */}
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#6C8971] flex items-center justify-center shrink-0">
              <img src={mail} className="w-7 sm:w-9 h-auto object-contain" alt="mail" />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold">
                Subscribe To Our Newsletter
              </h3>

              <p className="text-sm sm:text-base text-gray-500 mt-1">
                Lorem ipsum dolor sit amet, dummy
              </p>
            </div>

          </div>

          {/* INPUT + BUTTON */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

            <input
              placeholder="Your email"
              className="px-6 py-3 rounded-md w-full sm:w-[340px] outline-none border shadow-sm text-sm sm:text-base"
            />

            <button className="bg-[#6C8971] text-white px-10 py-3 rounded-md text-sm sm:text-base">
              Subscribe
            </button>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#6C8971] text-white py-12 sm:py-16">

        <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* LOGO */}
          <div>
            <img src={logo} className="w-32 sm:w-40 h-auto mb-4 object-contain" alt="logo" />

            <p className="text-sm sm:text-base opacity-80 leading-relaxed">
              Lorem ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li onClick={() => handleNav("/about")} className="cursor-pointer hover:underline">About Us</li>
              <li onClick={() => handleNav("/listings")} className="cursor-pointer hover:underline">Listings</li>
              <li onClick={() => handleNav("/services")} className="cursor-pointer hover:underline">Services</li>
              <li onClick={() => handleNav("/news")} className="cursor-pointer hover:underline">News</li>
            </ul>
          </div>

          {/* MORE LINKS */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">More Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li onClick={() => handleNav("/contact")} className="cursor-pointer hover:underline">Contact Us</li>
              <li onClick={() => handleNav("/faq")} className="cursor-pointer hover:underline">FAQ’s</li>
              <li onClick={() => handleNav("/terms")} className="cursor-pointer hover:underline">Terms & Conditions</li>
              <li onClick={() => handleNav("/privacy")} className="cursor-pointer hover:underline">Privacy Policy</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact Us</h4>

            <p className="text-sm opacity-80">Phone: +1 (123)456-0000</p>
            <p className="text-sm opacity-80">Email: info@agrivisionre.com</p>

            <h5 className="mt-4 mb-2 text-sm">Connect with Us</h5>

            <div className="flex gap-3">
              <img src={fb} className="w-9 h-9 bg-white p-2 rounded cursor-pointer object-contain" alt="fb" />
              <img src={tw} className="w-9 h-9 bg-white p-2 rounded cursor-pointer object-contain" alt="tw" />
              <img src={ig} className="w-9 h-9 bg-white p-2 rounded cursor-pointer object-contain" alt="ig" />
            </div>

          </div>

        </div>

      </footer>

      {/* COPYRIGHT */}
      <div className="text-center py-3 sm:py-4 text-xs sm:text-sm bg-white">
        © 2026 Agrivisionre. All Rights Reserved.
      </div>
    </>
  );
}