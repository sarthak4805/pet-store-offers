import React from "react";
import Puppy2 from "../assets/puppy2.jpg";
import Puppy3 from "../assets/puppy3.jpg";

const PromoBannerTwo = () => {
  return (
    <div className="w-[95%] md:w-[85%] mx-auto flex flex-col md:flex-row rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.4)] shadow-md mt-10 mb-10">
      {/* Left Images */}
      <div className="md:w-1/2 w-full flex justify-center items-center relative p-10 md:p-14 bg-[#59172B]">
        <img
          src={Puppy3}
          alt="Puppy playing with toy"
          className="w-40 md:w-48 transform -rotate-12 shadow-lg rounded-lg absolute left-8 bottom-8 md:left-16 md:bottom-12 border border-[rgba(255,255,255,0.6)]"
        />
        <img
          src={Puppy2}
          alt="Puppy on blue bed"
          className="w-44 md:w-56 transform rotate-6 shadow-lg rounded-lg absolute right-8 top-8 md:right-16 md:top-12 border border-[rgba(255,255,255,0.6)]"
        />
      </div>

      {/* Right Text Section */}
      <div className="md:w-1/2 bg-[#F5E6D0] p-10 md:p-16 flex flex-col justify-center text-[#3C0E1D]">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-6 leading-snug">
          Joyful Essentials For Your Best Friend
        </h2>
        <p className="text-2xl md:text-3xl font-bold mb-6">UNDER 399/-</p>
        <button className="bg-[#3C0E1D] text-[#F5E6D0] font-semibold px-8 py-3 rounded-lg border border-[rgba(255,255,255,0.4)] hover:bg-[#491423] transition-all duration-300">
          Shop now
        </button>
      </div>
    </div>
  );
};

export default PromoBannerTwo;
