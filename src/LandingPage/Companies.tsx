import React from "react";
import Marquee from "react-fast-marquee";

const companyList = [
  "amzon1",
  "google1",
  "microsoft",
  "netflex1",
  "uber",
  "tcs",
  "wipro",
  "adobe",
  "spotify",
];

const Companies = () => {
  return (
    <div className="mt-16 pb-6">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-8 text-gray-100">
        Trusted by <span className="text-yellow-400">1000+</span> Companies
      </h2>

      {/* Marquee */}
      <Marquee
        speed={40}
        pauseOnHover
        gradient={false}
        className="overflow-hidden"
      >
        {companyList.map((company, index) => (
          <div
            key={index}
            className="mx-4 sm:mx-6 md:mx-8 px-3 py-2 
                       bg-gray-800 hover:bg-gray-700 
                       rounded-xl transition-all duration-200 
                       cursor-pointer flex items-center justify-center"
          >
            <img
              src={`/Companies/${company}.png`}
              alt={company}
              className="h-8 sm:h-10 md:h-12 object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Companies;
