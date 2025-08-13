import React from "react";

const ReservationSection = () => {
  return (
    <div className="flex flex-col lg:flex-row mt-20 mb-10 lg:mb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-8" id="reservation">

      <div className="w-full lg:w-1/2">
        <iframe
          className="w-full h-[220px] sm:h-[300px] md:h-[350px] lg:h-[450px] rounded-md"
          src="https://www.youtube.com/embed/DWRcNpR6Kdc"
          title="Reservation Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>

      <div className="w-full lg:w-1/2 bg-[rgb(5,5,42)] pb-8 px-4 sm:px-8 rounded-md">
        <h3 className="italic pt-8 text-orange-500 font-[Segoe UI] text-base sm:text-lg">
          Reservations -----
        </h3>
        <h1 className="font-bold text-white font-verdana text-xl sm:text-3xl leading-snug">
          Book A Table Online
        </h1>

        <form className="mt-6 space-y-4">

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full sm:w-1/2 bg-white p-3 rounded-md outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full sm:w-1/2 bg-white p-3 rounded-md outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="datetime-local"
              className="w-full sm:w-1/2 bg-white p-3 rounded-md outline-none"
            />
            <input
              type="number"
              placeholder="No of People"
              className="w-full sm:w-1/2 bg-white p-3 rounded-md outline-none"
            />
          </div>


          <textarea
            placeholder="Special Request"
            className="w-full bg-white p-3 rounded-md outline-none resize-none min-h-[100px]"
          ></textarea>


          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md transition duration-300 w-full sm:w-auto"
          >
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReservationSection;
