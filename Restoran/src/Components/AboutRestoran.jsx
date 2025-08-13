import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const AboutRestoran = () => {
  const [experience, setExperience] = useState(0);
  const [chefs, setChefs] = useState(0);

  const expRef = React.useRef(null);
  const chefRef = React.useRef(null);

  const expInView = useInView(expRef, { once: true });
  const chefInView = useInView(chefRef, { once: true });

  useEffect(() => {
    let expInterval;
    if (expInView) {
      expInterval = setInterval(() => {
        setExperience((prev) => (prev < 15 ? prev + 1 : prev));
      }, 100);
    }
    return () => clearInterval(expInterval);
  }, [expInView]);

  useEffect(() => {
    let chefInterval;
    if (chefInView) {
      chefInterval = setInterval(() => {
        setChefs((prev) => (prev < 50 ? prev + 1 : prev));
      }, 40);
    }
    return () => clearInterval(chefInterval);
  }, [chefInView]);

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="aboutrestoran">
      <section className="flex flex-col md:flex-row items-center py-12 gap-8">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <motion.img
            src="https://themewagon.github.io/restoran/img/about-1.jpg"
            alt="About 1"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full object-cover  shadow-lg"
          />
          <motion.img
            src="https://themewagon.github.io/restoran/img/about-2.jpg"
            alt="About 2"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full sm:w-4/5 mx-auto mt-4 sm:mt-8 object-cover shadow-lg"
          />
          <motion.img
            src="https://themewagon.github.io/restoran/img/about-3.jpg"
            alt="About 3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full sm:w-4/5 sm:ml-auto mt-4 object-cover  shadow-lg"
          />
          <motion.img
            src="https://themewagon.github.io/restoran/img/about-4.jpg"
            alt="About 4"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full object-cover  shadow-lg"
          />
        </motion.div>

        {/* Text and Numbers */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h3 className="italic text-orange-500 mb-2 text-base sm:text-lg">
            About Us -----
          </h3>
          <h1 className="font-bold text-2xl sm:text-3xl mb-4 leading-snug">
            Welcome to Restoran
          </h1>
          <p className="mb-4 text-sm sm:text-base text-gray-700">
            Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu
            diam amet diam et eos.
          </p>
          <p className="mb-6 text-sm sm:text-base text-gray-700">
            Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu
            diam amet diam et eos.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start mb-6">
            <div className="flex items-center">
              <div className="border-l-4 border-orange-500 pl-4">
                <h1 ref={expRef} className="text-orange-500 font-bold text-2xl sm:text-3xl">
                  {experience}
                </h1>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Years of EXPERIENCE
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="border-l-4 border-orange-500 pl-4">
                <h1 ref={chefRef} className="text-orange-500 font-bold text-2xl sm:text-3xl">
                  {chefs}
                </h1>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Popular MASTER CHEFS
                </p>
              </div>
            </div>
          </div>

          <button className="bg-orange-500 px-5 py-2 sm:px-6 sm:py-3 text-white text-sm sm:text-lg hover:scale-105 transition-transform">
            Read More
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutRestoran;
