import React from "react";
import Img from "../assets/footer-bg.jpg";

function Footer() {
  return (
    <div
      className="relative w-full min-h-screen flex flex-col justify-between bg-cover bg-center"
      style={{ backgroundImage: `url(${Img})` }}
    >
      <div className="absolute inset-0 bg-[#213b52]/80 flex items-center justify-center">
        <div className="relative z-10 flex flex-col items-center text-center px-4 py-24 md:py-32">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            Harvoxx Tech. Hub.
          </h1>

          <div className="flex items-center w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mb-6 sm:mb-8">
            <div className="flex-1 h-[1px] bg-gray-400"></div>
            <div className="w-12 h-1 bg-yellow-500 mx-2 rounded"></div>
            <div className="flex-1 h-[1px] bg-gray-400"></div>
          </div>

          <p className="text-gray-200 text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 md:mb-10 max-w-md sm:max-w-xl md:max-w-2xl">
            Get latest info on our events, trainings, and tech presentations.
            Subscribe below
          </p>

          <div className="flex flex-col sm:flex-row w-full max-w-md sm:max-w-2xl gap-4">
            <input
              type="email"
              placeholder="Enter your Email"
              className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-full sm:rounded-l-full bg-gray-200 text-gray-700 focus:outline-none text-sm sm:text-base"
            />
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-full sm:rounded-r-full transition duration-300 text-sm sm:text-base">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="relative z-10 text-white px-6 sm:px-10 pb-6 mt-12 sm:mt-16 md:mt-20">
        <p className="text-xs sm:text-sm text-center sm:text-left">
          © Copyright <span className="font-bold">Harvoxx Tech. Hub.</span> All
          Rights Reserved
        </p>
      </div>
    </div>
  );
}

export default Footer;
