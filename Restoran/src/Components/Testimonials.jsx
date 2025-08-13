import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    name: "John Doe",
    role: "Customer",
    message: "Absolutely amazing service! Will definitely come back again.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sarah Smith",
    role: "Designer",
    message: "The best dining experience I’ve ever had. Highly recommended!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Michael Brown",
    role: "Food Blogger",
    message: "Outstanding quality and taste. A must-visit restaurant.",
    image: "https://randomuser.me/api/portraits/men/53.jpg",
  },
  {
    name: "Emma Wilson",
    role: "Traveller",
    message: "Perfect ambiance and delicious meals. Loved it!",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const TestimonialSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0",
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          centerMode: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
      {
        breakpoint: 480, // mobile
        settings: {
          slidesToShow: 1,
          centerMode: false,
          arrows: false,
        },
      },
    ],
  };

  return (
    <div className="py-20 text-white mb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="testimonials">

      <div className="text-center mb-8">
        <h3 className="italic font-semibold text-orange-500 text-sm sm:text-base md:text-lg">
          ----- Testimonials -----
        </h3>
        <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl mt-2 text-black">
          Our Clients Say!!
        </h1>
      </div>


      <Slider {...settings}>
        {testimonials.map((t, index) => (
          <div key={index} className="px-2 sm:px-4">
            <div className="text-black hover:bg-orange-700 hover:text-white p-4 sm:p-6 rounded-xl shadow-lg text-center hover:scale-105 transition-transform duration-300 h-full flex flex-col items-center">
              <img
                src={t.image}
                alt={t.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4 border-4 border-orange-500"
              />
              <p className="italic mb-4 text-sm sm:text-base">"{t.message}"</p>
              <h4 className="font-semibold text-lg">{t.name}</h4>
              <p className="text-xs sm:text-sm text-gray-400">{t.role}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TestimonialSlider;
