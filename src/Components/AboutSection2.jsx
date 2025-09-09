import React from "react";
import { useInView } from "react-intersection-observer";

const AboutSection2 = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Left Images */}
      <div className="grid grid-cols-2 gap-6">
        {/* First Image */}
        <div className="relative flex-col items-center justify-center">
          <img
            src="https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/two-movers-in-uniform-transporting-cardboard-boxes-and-furniture-in-apartment.jpg"
            alt="Movers"
            className="rounded-lg shadow-lg w-full h-72 object-cover"
          />
        </div>

        {/* Second Image */}
        <div className="flex flex-col items-center justify-center">
          <img
            src="https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/female-manager-interacting-with-mover-e1618304379678.jpg"
            alt="Manager"
            className="rounded-lg shadow-lg mb-6 w-full h-72 object-cover"
          />
          {/* Years of Experience */}
          <div className="bg-yellow-500 text-black text-center px-6 py-6 rounded shadow-lg">
            <h3 className="text-4xl font-bold">48+</h3>
            <p className="text-sm uppercase tracking-wide">
              Years of Experience
            </p>
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div ref={ref}>
        <p className="text-yellow-500 font-semibold uppercase mb-2">About Us</p>
        <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-snug">
          We Professional Moving Company
        </h2>
        <p className="text-gray-600 mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eius
          tempor incididunt ut labore et dolore magna aliqua. Ut enim adiqua
          minim veniam quis nostrud exercitation ullamco
        </p>

        {/* Progress Bars */}
        <div className="space-y-6">
          {[
            { title: "Product Building", value: 90 },
            { title: "Residential Movers", value: 82 },
            { title: "Quick Transportation", value: 97 },
          ].map((item, index) => (
            <div key={index}>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>{item.title}</span>
                <span>{item.value}%</span>
              </div>
              <div className="w-full bg-gray-200 h-1.5 rounded">
                <div
                  className="bg-yellow-500 h-1.5 rounded transition-all duration-1000 ease-out"
                  style={{
                    width: inView ? `${item.value}%` : "0%",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <button className="mt-8 bg-[#0f1a24] text-white px-6 py-3 font-semibold rounded hover:bg-gray-900 transition">
          Know More
        </button>
      </div>
    </section>
  );
};

export default AboutSection2;
