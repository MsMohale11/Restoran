import React, { useState } from "react";
import { motion } from "framer-motion";

const MenuCards = () => {
  const [selected, setSelected] = useState("Popular");

  const menuData = {
    Popular: [
      "https://themewagon.github.io/restoran/img/menu-1.jpg",
      "https://themewagon.github.io/restoran/img/menu-3.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
      "https://themewagon.github.io/restoran/img/menu-2.jpg",
      "https://themewagon.github.io/restoran/img/menu-3.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
      "https://themewagon.github.io/restoran/img/menu-1.jpg",
      "https://themewagon.github.io/restoran/img/menu-2.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
    ],
    Special: [
      "https://themewagon.github.io/restoran/img/menu-1.jpg",
      "https://themewagon.github.io/restoran/img/menu-3.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
      "https://themewagon.github.io/restoran/img/menu-7.jpg",
      "https://themewagon.github.io/restoran/img/menu-1.jpg",
      "https://themewagon.github.io/restoran/img/menu-2.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
      "https://themewagon.github.io/restoran/img/menu-1.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
    ],
    Lovely: [
      "https://themewagon.github.io/restoran/img/menu-1.jpg",
      "https://themewagon.github.io/restoran/img/menu-3.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
      "https://themewagon.github.io/restoran/img/menu-2.jpg",
      "https://themewagon.github.io/restoran/img/menu-1.jpg",
      "https://themewagon.github.io/restoran/img/menu-3.jpg",
      "https://themewagon.github.io/restoran/img/menu-5.jpg",
    ],
  };

  const tabItems = [
    {
      name: "Popular",
      label: "Breakfast",
      img: "https://tse1.mm.bing.net/th?id=OIP.GeNyBKOV2XosD5c37rmpYAAAAA&pid=Api&P=0&h=180",
    },
    {
      name: "Special",
      label: "Lunch",
      img: "https://tse4.mm.bing.net/th?id=OIP.-6-JmHjtmU59tiumJapf9wAAAA&pid=Api&P=0&h=180",
    },
    {
      name: "Lovely",
      label: "Dinner",
      img: "http://pluspng.com/img-png/png-eat-circle-dining-eat-eating-food-orange-restaurant-icon-512.png",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div id="menucards">
      <section className="px-4 sm:px-6 md:px-12 py-12">
        {/* Title */}
        <div className="text-center">
          <h3 className="italic text-semibold pt-10 sm:pt-20 text-orange-500 font-sans text-xs sm:text-sm">
            ----- food menu -----
          </h3>
          <h1 className="font-bold text-lg sm:text-xl md:text-2xl">
            Most Popular Items
          </h1>
        </div>

        <motion.div
          className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-3 sm:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {tabItems.map((tab) => (
            <motion.div
              key={tab.name}
              onClick={() => setSelected(tab.name)}
              className={`flex w-28 sm:w-36 border-b-2 pb-2 cursor-pointer transition-all duration-300 text-xs sm:text-sm items-center gap-2 ${selected === tab.name ? "border-orange-500" : "border-gray-400"
                }`}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0">
                <img
                  src={tab.img}
                  alt={tab.name}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-gray-700 text-[10px] sm:text-xs">
                  {tab.name}
                </span>
                <span className="font-medium text-black text-[10px] sm:text-xs">
                  {tab.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {menuData[selected].map((img, idx) => (
            <motion.div
              key={idx}
              className="flex gap-2 sm:gap-3"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-14 sm:w-16 flex-shrink-0">
                <img
                  src={img}
                  alt="Menu item"
                  className="w-full object-cover rounded-sm"
                />
              </div>
              <div className="flex-1">
                <h3 className="border-b border-gray-400 pb-1 font-semibold text-xs sm:text-sm">
                  Chicken Burger
                </h3>
                <p className="pt-1 text-gray-600 text-[10px] sm:text-xs leading-snug">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
                <p className=" text-orange-600 text-right text-xl font-semibold leading-snug">
                  $117
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default MenuCards;
