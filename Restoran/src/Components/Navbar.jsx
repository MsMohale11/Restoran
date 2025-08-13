import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToView = (id) => {
    if (isHomePage) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {

      navigate("/", { state: { scrollTo: id } });
    }
    setIsOpen(false);
    setDropdownOpen(null);
  };

  const navLinks = [
    { name: "Home", id: "restoran" },
    { name: "About", id: "aboutrestoran" },
    { name: "Services", id: "services" },
    {
      name: "Pages ▼",
      subItems: [
        { name: "Our Team", id: "chefs" },
        { name: "Testimonials", id: "testimonials" },
        { name: "Booking", id: "reservation" },
      ],
    },
    { name: "Menu", id: "menucards" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 py-3 flex justify-between items-center transition-all duration-500 ${scrolled
          ? "bg-gray-700/90 backdrop-blur text-white shadow-lg"
          : "bg-[rgb(38,38,64)] text-white"
        }`}
    >

      <div
        className="text-xl font-bold text-orange-500 cursor-pointer"
        onClick={() => (isHomePage ? scrollToView("restoran") : navigate("/"))}
      >
        Restoran
      </div>


      <ul className="hidden md:flex gap-6 items-center text-md">
        {navLinks.map((link, i) => {
          if (!isHomePage && !link.to && link.name !== "Home") return null;

          return (
            <li key={i} className="relative">
              {link.subItems && isHomePage ? (
                <button
                  onClick={() =>
                    setDropdownOpen(dropdownOpen === i ? null : i)
                  }
                  className="hover:text-orange-500 transition-colors duration-300"
                >
                  {link.name}
                </button>
              ) : link.to ? (
                <Link
                  to={link.to}
                  className="hover:text-orange-500 transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ) : (
                <button
                  onClick={() => scrollToView(link.id)}
                  className="hover:text-orange-500 transition-colors duration-300"
                >
                  {link.name}
                </button>
              )}


              {link.subItems && dropdownOpen === i && isHomePage && (
                <ul className="absolute top-full left-0 text-black mt-2 rounded shadow-lg">
                  {link.subItems.map((sub, idx) => (
                    <li key={idx}>
                      <button
                        onClick={() => scrollToView(sub.id)}
                        className="block px-4 py-2 bg-white hover:bg-orange-500 w-full text-left"
                      >
                        {sub.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
        {isHomePage && (
          <li>
            <button
              onClick={() => scrollToView("reservation")}
              className="bg-orange-500 px-4 py-2 text-black font-semibold rounded hover:scale-105 transition-transform"
            >
              Book A Table
            </button>
          </li>
        )}
      </ul>


      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none text-2xl"
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>


      {isOpen && (
        <div className="md:hidden bg-[rgb(38,38,64)] text-white px-6 py-4 space-y-3 absolute top-14 left-0 w-full z-40">
          {navLinks.map((link, i) => {
            if (!isHomePage && !link.to && link.name !== "Home") return null;

            return (
              <div key={i}>
                {link.subItems && isHomePage ? (
                  <button
                    onClick={() =>
                      setDropdownOpen(dropdownOpen === i ? null : i)
                    }
                    className="block w-full text-left hover:text-orange-500 transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                ) : link.to ? (
                  <Link
                    to={link.to}
                    className="block w-full text-left hover:text-orange-500 transition-colors duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    onClick={() => scrollToView(link.id)}
                    className="block w-full text-left hover:text-orange-500 transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                )}


                {link.subItems && dropdownOpen === i && isHomePage && (
                  <div className="pl-4 mt-1 space-y-1">
                    {link.subItems.map((sub, idx) => (
                      <button
                        key={idx}
                        onClick={() => scrollToView(sub.id)}
                        className="block w-full text-left hover:text-orange-500 transition-colors duration-300"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {isHomePage && (
            <button
              onClick={() => scrollToView("reservation")}
              className="bg-orange-500 w-full py-2 text-black font-semibold rounded block text-center"
            >
              Book A Table
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
