import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
// import MenuCards from "./MenuCards";
// import ReservationSection from "./Reservation";
// import TestimonialSlider from "./Testimonials";
// import Navbar from "./Navbar";

const Restoran = () => {
  const [experience, setExperience] = useState(0);
  const [chefs, setChefs] = useState(15);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const expInterval = setInterval(() => {
      setExperience((prev) => (prev < 15 ? prev + 1 : prev));
    }, 200);
    const chefInterval = setInterval(() => {
      setChefs((prev) => (prev < 50 ? prev + 1 : prev));
    }, 80);
    return () => {
      clearInterval(expInterval);
      clearInterval(chefInterval);
    };
  }, []);

  return (
    <div className="font-sans max-w-7xl mx-40" id="restoran">
   
  <section
  className="mt-16 h-[600px] bg-cover bg-center"
  style={{
    backgroundImage:
      "url(https://themewagon.github.io/restoran/img/bg-hero.jpg)",
  }}
>
  <div className="h-[700px] flex flex-col md:flex-row items-center px-6 md:px-8 py-12 md:py-16 gap-6 md:gap-0
                  bg-blue-900/70 backdrop-blur-md">
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-white md:w-1/2 text-center md:text-left"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
        Enjoy Our <br /> Delicious Meal
      </h1>
      <p className="mb-6 text-sm sm:text-base max-w-lg mx-auto md:mx-0">
        Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu
        diam amet diam et eos. Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, veniam.
      </p>
      <button className="bg-orange-500 text-white px-5 py-2 sm:px-6 sm:py-3 font-semibold hover:scale-105 transition-transform">
        Book A Table
      </button>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="md:w-1/2 flex justify-center"
    >
      <img
        src="https://themewagon.github.io/restoran/img/hero.png"
        alt="Dish"
        className="w-full sm:w-3/4 md:w-full lg:w-[600px] xl:w-[700px] animate-[spin_80s_linear_infinite]"
      />
    </motion.div>
  </div>
</section>

    </div>
  );
};

export default Restoran;
