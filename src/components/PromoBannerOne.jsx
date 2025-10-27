import React from "react";
import Puppy1 from "../assets/puppy1.jpg";

const PromoBannerOne = () => {
  // Define colors based on the image
  const MAROON_BG = "#59172B";
  const BEIGE_ACCENT = "#F5E6D0";

  // Common style for the large headline text
  const headlineStyle = "font-serif text-[20px] md:text-4xl lg:text-6xl leading-none whitespace-nowrap";
  
  // Custom height/width for the offer strip
  const offerStripStyle = { 
    height: '100px', 
    padding: '0 20px', 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  };

  return (
    // Main container with updated MAROON background, rounded corners and light white border
    <div className="w-[95%] md:w-[85%] mx-auto mt-10 rounded-2xl overflow-hidden shadow-2xl border border-white/20" style={{ background: MAROON_BG }}>
      
      {/* Container defining the height and relative positioning for children */}
      <div className="relative flex h-[300px] md:h-[400px] lg:h-[480px]">
        
        {/* === Left 50% Background: Image + Overlay === */}
        <div className="relative w-1/2 h-full">
          <img 
            src={Puppy1} 
            alt="Puppies eating" 
            className="w-full h-full object-cover" 
          />
          {/* Subtle beige overlay */}
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(245,230,208,0.2)" }} />
        </div>

        {/* === Right 50% Background: Solid Maroon === */}
        <div className="w-1/2 h-full" style={{ background: MAROON_BG }} />

        {/* === 1. ABSOLUTE: MAIN HEADLINE TEXT (MOVED FURTHER RIGHT) === */}
        <div 
          // INCREASED padding-left (pl-24 / lg:pl-32) to ensure the maximum shift to the right
          className="absolute inset-0 flex items-center pl-24 md:pl-28 lg:pl-32 pointer-events-none"
          style={{ top: '25%', transform: 'translateY(-50%)' }} 
        >
          <h2 className={headlineStyle} style={{ display: "inline-flex", alignItems: "center" }}>
            
            {/* "Nutirious meals for" */}
            <span
              className="font-normal"
              style={{ color: "#3C0E1D" }} 
            >
              Nutirious meals for
            </span>
            
            {/* "happy pet!" (Seamlessly connected, outside image) */}
            <span
              className="font-normal -ml-2 lg:-ml-3" 
              style={{
                color: BEIGE_ACCENT, 
                paddingLeft: "20px", 
              }}
            >
              happy pet !
            </span>
          </h2>
        </div>

        {/* === 2. ABSOLUTE: MIN. 70% OFF* Box (Moved lower) === */}
        <div
          className="absolute"
          style={{
            left: "50%", 
            top: "60%", 
            transform: "translateY(-50%)", 
            width: "40%", 
          }}
        >
          {/* Box text remains dark maroon, background is beige */}
          <div 
            className="text-[#3C0E1D] font-bold text-2xl md:text-3xl lg:text-4xl shadow-md whitespace-nowrap"
            style={{ ...offerStripStyle, background: BEIGE_ACCENT }}
          >
            MIN. 70% OFF*
          </div>
        </div>

        {/* === 3. ABSOLUTE: Shop now Button (Moved up) === */}
        <div
          className="absolute"
          style={{
            left: "75%", 
            transform: "translateX(-50%)", 
            bottom: "10%", 
          }}
        >
          {/* Button text is dark maroon, background is beige */}
          <button
            className="font-serif text-lg md:text-xl rounded-full px-10 py-3 shadow-lg hover:shadow-xl transition-shadow"
            style={{
              background: BEIGE_ACCENT, 
              color: "#3C0E1D",      
              boxShadow: "0 6px 18px rgba(0,0,0,0.25)", 
            }}
          >
            Shop now
          </button>
        </div>

      </div>
    </div>
  );
};

export default PromoBannerOne;