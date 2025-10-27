import React from "react";
import HeroSection from "./components/HeroSection";
import OffersSection from "./components/OffersSection";
import PromoBannerOne from "./components/PromoBannerOne";
import PromoBannerTwo from "./components/PromoBannerTwo";

function App() {
  return (
    <div className="App bg-[#3C0E1D] text-[#F5E6D0] flex flex-col items-center">
      <HeroSection />
      <OffersSection />
      <PromoBannerOne />
      <PromoBannerTwo />
    </div>
  );
}

export default App;
