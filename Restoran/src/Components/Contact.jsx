import React from 'react'
import Footer from './Footer';

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="relative bg-gray-900 text-white">
        <img
          src="/path-to-your-header-image.jpg"
          alt="Header"
          className="w-full h-64 object-cover opacity-40"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-orange-500">
            HOME / PAGES / <span className="text-white">CONTACT</span>
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-12 px-6 text-center">
        <p className="text-orange-500 font-semibold mb-2">Contact Us</p>
        <h2 className="text-3xl font-bold mb-8">Contact For Any Query</h2>

        <div className="grid md:grid-cols-3 gap-8 text-left mb-12">
          <div>
            <h3 className="text-orange-500 font-semibold mb-2">Booking</h3>
            <p className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-orange-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M2 3h20v18H2V3zm2 2v14h16V5H4zm2 2h12v2H6V7zm0 4h12v2H6v-2zm0 4h8v2H6v-2z" />
              </svg>
              book@example.com
            </p>
          </div>

          <div>
            <h3 className="text-orange-500 font-semibold mb-2">General</h3>
            <p className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-orange-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M2 3h20v18H2V3zm2 2v14h16V5H4zm2 2h12v2H6V7zm0 4h12v2H6v-2zm0 4h8v2H6v-2z" />
              </svg>
              info@example.com
            </p>
          </div>

          <div>
            <h3 className="text-orange-500 font-semibold mb-2">Technical</h3>
            <p className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-orange-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M2 3h20v18H2V3zm2 2v14h16V5H4zm2 2h12v2H6V7zm0 4h12v2H6v-2zm0 4h8v2H6v-2z" />
              </svg>
              tech@example.com
            </p>
          </div>
        </div>


        <div className="grid md:grid-cols-2 gap-8">

          <div>
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.6632548394343!2d-74.006015!3d40.712728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316b6caa03%3A0x8e4b8874ef444c!2sNew%20York%2C%20United%20States!5e0!3m2!1sen!2sin!4v1691929280000!5m2!1sen!2sin"
              width="100%"
              height="400"
              className="border-0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>


          <div>
            <form className="space-y-4">
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-1/2 p-3 border border-gray-300 rounded"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-1/2 p-3 border border-gray-300 rounded"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full p-3 border border-gray-300 rounded"
              />
              <textarea
                placeholder="Message"
                rows="5"
                className="w-full p-3 border border-gray-300 rounded"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-orange-500 text-white p-3 rounded font-semibold hover:bg-orange-600 transition"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />

    </div>
  );
};

export default Contact