import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaTwitter,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0B0C2A] text-white pt-12 pb-6">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

        <div>
          <h3 className="text-orange-500 italic font-semibold text-lg sm:text-xl mb-4">
            Company{" "}
            <span className="inline-block w-12 h-[2px] bg-orange-500 ml-2"></span>
          </h3>
          <ul className="space-y-2 text-sm sm:text-base">
            <li className="hover:text-orange-400 cursor-pointer">
              &gt; About Us
            </li>
            <li className="hover:text-orange-400 cursor-pointer">
              &gt; Contact Us
            </li>
            <li className="hover:text-orange-400 cursor-pointer">
              &gt; Reservation
            </li>
            <li className="hover:text-orange-400 cursor-pointer">
              &gt; Privacy Policy
            </li>
            <li className="hover:text-orange-400 cursor-pointer">
              &gt; Terms & Condition
            </li>
          </ul>
        </div>


        <div>
          <h3 className="text-orange-500 italic font-semibold text-lg sm:text-xl mb-4">
            Contact{" "}
            <span className="inline-block w-12 h-[2px] bg-orange-500 ml-2"></span>
          </h3>
          <ul className="space-y-2 text-sm sm:text-base">
            <li className="flex items-start sm:items-center gap-2">
              <FaMapMarkerAlt className="text-orange-500 text-sm mt-1 sm:mt-0" />
              123 Street, New York, USA
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-orange-500 text-sm" /> +012 345 67890
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-orange-500 text-sm" /> info@example.com
            </li>
          </ul>
          <div className="flex flex-wrap gap-3 mt-4">
            {[FaTwitter, FaFacebookF, FaYoutube, FaLinkedinIn].map(
              (Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-orange-500 p-2 rounded-full hover:bg-orange-600 text-sm transition-colors duration-200"
                >
                  <Icon />
                </a>
              )
            )}
          </div>
        </div>


        <div>
          <h3 className="text-orange-500 italic font-semibold text-lg sm:text-xl mb-4">
            Opening{" "}
            <span className="inline-block w-12 h-[2px] bg-orange-500 ml-2"></span>
          </h3>
          <p className="text-sm sm:text-base">Monday - Saturday</p>
          <p className="mb-4 text-sm sm:text-base">09AM - 09PM</p>
          <p className="text-sm sm:text-base">Sunday</p>
          <p className="text-sm sm:text-base">10AM - 08PM</p>
        </div>


        <div>
          <h3 className="text-orange-500 font-bold text-lg sm:text-xl mb-4">
            Newsletter{" "}
            <span className="inline-block w-12 h-[2px] bg-orange-500 ml-2"></span>
          </h3>
          <p className="mb-4 text-gray-300 text-sm sm:text-base">
            Dolor amet sit justo amet elitr clita ipsum elitr est.
          </p>
          <div className="flex flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Your email"
              className="p-3 flex-1 rounded-md sm:rounded-l-md sm:rounded-r-none outline-none text-black mb-3 sm:mb-0"
            />
            <button className="bg-orange-500 px-4 py-3 hover:bg-orange-600 rounded-md sm:rounded-none sm:rounded-md transition-colors duration-200">
              SIGNUP
            </button>
          </div>
        </div>
      </div>


      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-xs sm:text-sm px-4">
        © Your Site Name, All Right Reserved. Designed By{" "}
        <a href="#" className="text-orange-500 hover:underline">
          HTML Codex
        </a>{" "}
        <br className="sm:hidden" />
        Distributed By{" "}
        <a href="#" className="text-orange-500 hover:underline">
          ThemeWagon
        </a>
      </div>
    </footer>
  );
};

export default Footer;
