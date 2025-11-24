import React from 'react';

const Marquee: React.FC = () => {
  const items = [
    "ELITE DISCOVERY", "PREDICTIVE ANALYTICS", "GLOBAL REACH", "ROI VERIFICATION", 
    "SEAMLESS WORKFLOW", "AUDIENCE TRUTH", "FUTURE OF MEDIA", "CURATED NETWORK",
    "BRAND SAFETY", "INTELLIGENT MATCHING"
  ];

  return (
    <div className="w-full bg-salon-black text-white/30 py-6 overflow-hidden border-y border-white/5">
      <div className="flex w-[200%] animate-marquee group">
        <div className="flex w-1/2 justify-around">
          {items.map((item, index) => (
            <span key={index} className="text-xs md:text-sm font-bold tracking-[0.3em] whitespace-nowrap px-12 flex items-center hover:text-salon-gold transition-colors duration-300">
              {item}
              <span className="w-1 h-1 bg-salon-gold rounded-full ml-12 opacity-50"></span>
            </span>
          ))}
        </div>
        <div className="flex w-1/2 justify-around">
          {items.map((item, index) => (
            <span key={`dup-${index}`} className="text-xs md:text-sm font-bold tracking-[0.3em] whitespace-nowrap px-12 flex items-center hover:text-salon-gold transition-colors duration-300">
              {item}
              <span className="w-1 h-1 bg-salon-gold rounded-full ml-12 opacity-50"></span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;