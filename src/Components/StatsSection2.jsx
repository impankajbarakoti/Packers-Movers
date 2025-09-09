// StatsSection.jsx
import React from "react";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { FaUsers, FaTruck, FaGift } from "react-icons/fa";
import { GiWeight } from "react-icons/gi";

const stats = [
  {
    icon: <FaUsers className="text-yellow-400 text-4xl md:text-5xl mb-3" />,
    number: 9154,
    label: "Clients Trust In Us",
  },
  {
    icon: <GiWeight className="text-yellow-400 text-4xl md:text-5xl mb-3" />,
    number: 11430,
    label: "Tons Of Goods",
  },
  {
    icon: <FaTruck className="text-yellow-400 text-4xl md:text-5xl mb-3" />,
    number: 5980,
    label: "Km For Year",
  },
  {
    icon: <FaGift className="text-yellow-400 text-4xl md:text-5xl mb-3" />,
    number: 789,
    label: "Held Shares",
  },
];

const StatsSection2 = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div
      className="relative bg-fixed bg-center bg-no-repeat bg-cover py-16 sm:py-20 md:py-24"
      style={{
        backgroundImage:
          "url('https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/moving-foreman-controlling-uploading-and-managing-mover.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 text-center text-white">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center"
            >
              {stat.icon}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                {inView && (
                  <CountUp
                    start={0}
                    end={stat.number}
                    duration={2.5}
                    separator=","
                  />
                )}
              </h2>
              <p className="mt-2 text-sm sm:text-base md:text-lg font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection2;
