import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const chefs = [
    {
        img: "https://themewagon.github.io/restoran/img/team-1.jpg",
        name: "Full Name",
        designation: "Designation",
        socials: ["facebook", "twitter", "instagram"],
    },
    {
        img: "https://themewagon.github.io/restoran/img/team-2.jpg",
        name: "Full Name",
        designation: "Designation",
        socials: ["facebook", "twitter", "instagram"],
    },
    {
        img: "https://themewagon.github.io/restoran/img/team-3.jpg",
        name: "Full Name",
        designation: "Designation",
        socials: ["facebook", "twitter", "instagram"],
    },
    {
        img: "https://themewagon.github.io/restoran/img/team-4.jpg",
        name: "Full Name",
        designation: "Designation",
        socials: ["facebook", "twitter", "instagram"],
    },
];

const Directors = () => {
    return (
        <div className="bg-gray-50 py-24 px-4" id="chefs">
            <div className="max-w-7xl mx-auto text-center mb-20">
                <p className="text-orange-500 italic font-semibold mb-3 text-lg sm:text-xl">
                   ------- Team Members -------
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
                    Our Master Chefs
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-16 max-w-6xl mx-auto">
                {chefs.map((chef, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-2xl rounded-2xl p-10 flex flex-col items-center relative cursor-pointer overflow-hidden transform transition-transform duration-500 hover:scale-105 group"
                    >
                        {/* Image */}
                        <img
                            src={chef.img}
                            alt={chef.name}
                            className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover mb-6 transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Name & Designation */}
                        <h3 className="font-bold text-2xl sm:text-3xl text-gray-900 mb-2 transition-transform duration-500 group-hover:-translate-y-1">
                            {chef.name}
                        </h3>
                        <p className="text-gray-500 text-lg sm:text-xl mb-10 transition-transform duration-500 group-hover:-translate-y-1">
                            {chef.designation}
                        </p>

                        {/* Social Icons */}
                        {chef.socials.length > 0 && (
                            <div className="flex space-x-4 absolute bottom-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
                                {chef.socials.includes("facebook") && (
                                    <a
                                        href="#"
                                        className="bg-orange-500 text-white p-4 rounded-t-xl text-base sm:text-lg transform transition-transform duration-500 hover:scale-125"
                                    >

                                        <FaFacebookF />
                                    </a>
                                )}
                                {chef.socials.includes("twitter") && (
                                    <a
                                        href="#"
                                        className="bg-orange-500 text-white p-4 rounded-t-xl text-base sm:text-lg transform transition-transform duration-500 hover:scale-125"
                                    >

                                        <FaTwitter />
                                    </a>
                                )}
                                {chef.socials.includes("instagram") && (
                                    <a
                                        href="#"
                                        className="bg-orange-500 text-white p-4 rounded-t-xl text-base sm:text-lg transform transition-transform duration-500 hover:scale-125"
                                    >

                                        <FaInstagram />
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Directors;
