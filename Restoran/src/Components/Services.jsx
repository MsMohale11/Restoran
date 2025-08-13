import React from "react";
import { motion } from "framer-motion";

const Services = () => {
  const services = [
    {
      img: "https://upload.wikimedia.org/wikipedia/commons/2/23/Emblem-person-orange.svg",
      title: "Master Chefs",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/7763/7763269.png",
      title: "Quality Food",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/8906/8906844.png",
      title: "Online Order",
    },
    {
      img: "https://images.vexels.com/media/users/3/140917/isolated/preview/a603378e5c503b6ec76a8117020638ea--cone-do-telefone-de-laranja-by-vexels.png",
      title: "24/7 Service",
    },
  ];

  return (
   <div id="services" className="px-6 py-12 max-w-7xl mx-auto mt-10">

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
        {services.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            className="shadow-md p-6 text-center transition-all duration-300 hover:bg-orange-500 hover:text-white "
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-12 sm:w-16 mx-auto mb-4"
            />
            <h4 className="font-bold text-base sm:text-lg">{item.title}</h4>
            <p className="text-xs sm:text-sm">
              Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam
            </p>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Services;
