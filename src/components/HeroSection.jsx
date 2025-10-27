import React from "react";
import DogImage from "../assets/dog-img.jpg";

const HeroSection = () => {
  return (
    <div className="w-[95%] md:w-[85%] rounded-xl overflow-hidden border border-[rgba(255,255,255,0.4)] shadow-lg mt-10">
      <div className="flex flex-col md:flex-row">
        {/* Left Image */}
        <div className="md:w-1/2 w-full">
          <img
            src={DogImage}
            alt="Happy Dog"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 w-full bg-[#3C0E1D] flex flex-col justify-center items-center text-center px-8 md:px-16 py-12">
          <h3 className="text-xl md:text-2xl font-light mb-3 tracking-wide">
            Happy Pets , Happy Life
          </h3>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-widest">
            PAWSOME
          </h1>
          <p className="text-lg md:text-xl mb-3">
            Get your Accessories &amp; Treats at
          </p>
          <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-10">
            30% off
          </h2>
          <button className="bg-[#F5E6D0] text-[#3C0E1D] font-semibold uppercase tracking-wide px-10 py-3 rounded-lg text-lg shadow-md hover:bg-[#e4d1b8] transition-all duration-300">
            Shop now
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
