// LatestWork.jsx
import React from "react";

const works = [
  {
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/business-lady-asking-mover-about-delivery-order-e1618304340560.jpg",
  },
  {
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/courier-working-with-parcels-in-warehouse-e1618304334390.jpg",
  },
  {
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/moving-in-new-house-e1618304356777.jpg",
  },
];

const LatestWork = () => {
  return (
    <div className="relative w-full">
      {/* Background Section */}
      <div
        className="relative py-20 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/courier-and-woman-holding-cardboard-box.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 flex">
          <div className="w-1/3 bg-yellow-400 clip-path-custom"></div>
          <div className="w-2/3 bg-[#0f1a2c] opacity-90"></div>
        </div>

        {/* Text Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <p className="text-yellow-400 font-semibold uppercase">Our Work</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Our Latest Work
          </h2>
          <p className="mt-3 text-gray-200 text-sm md:text-base max-w-2xl mx-auto">
            Proin ullamcorper pretium orci. Donec nec scelerisque leo. Nam massa
            dolor imperdiet nec consequat at, consequat sit amet diam.
          </p>
        </div>
      </div>

      {/* Image Cards - Overlapping */}
      <div className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 justify-items-center">
          {works.map((work, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg bg-white w-full sm:w-[90%] md:w-full"
            >
              <img
                src={work.img}
                alt="Work"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestWork;
