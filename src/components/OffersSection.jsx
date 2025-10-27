import React from "react";
import Dog1 from "../assets/dog1.jpg";
import Cat1 from "../assets/cat1.jpg";
import Dog2 from "../assets/dog2.jpg";

const OffersSection = () => {
  const offersCards = [
    { img: Dog1, title: "Gourmet Grain-Free Dog Food" },
    { img: Cat1, title: "Interactive Feather Wand for Cat" },
    { img: Dog2, title: "Premium Protein-Rich Dog Treats" },
  ];

  return (
    <div className="w-[95%] md:w-[85%] bg-[#3C0E1D] text-[#F5E6D0] border border-[rgba(255,255,255,0.4)] rounded-xl mt-10 py-16 px-6 md:px-20 text-center shadow-md">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Pamper Your Pet , Save Your Wallet
      </h2>
      <p className="text-base md:text-lg max-w-3xl mx-auto mb-14 leading-relaxed">
        Discover unbeatable deals on premium food, fun toys and cozy essentials.
        <br />
        Because your best friend deserves the very best, without breaking the bank.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
        {offersCards.map((card, index) => (
          <div
            key={index}
            className="bg-[#59172B] rounded-xl overflow-hidden shadow-lg w-[90%] md:w-[320px] text-left border border-[rgba(255,255,255,0.2)]"
          >
            <div className="relative">
              <img src={card.img} alt={card.title} className="w-full h-56 object-cover" />
              <div className="absolute top-3 left-3 bg-[#F5E6D0] text-[#3C0E1D] font-semibold text-sm px-3 py-1 rounded-full">
                30% off
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">{card.title}</h3>
              <ul className="text-sm space-y-2 mb-8">
                <li>✔️ Grain-free and easy to digest</li>
                <li>✔️ Rich in natural nutrients</li>
                <li>✔️ Vet-recommended formula</li>
              </ul>
              <div className="text-center">
                <button className="bg-[#F5E6D0] text-[#3C0E1D] font-semibold px-8 py-2 rounded-md text-base hover:bg-[#e4d1b8] transition-all">
                  Shop now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OffersSection;
