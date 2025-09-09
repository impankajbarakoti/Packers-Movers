import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 48, label: "Years of Experience" },
  { value: 2354, label: "Project Completed" },
];

const Counter = ({ value, label, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 30);

      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(counter);
        }
        setCount(Math.floor(start));
      }, 30);
    }
  }, [inView, value]);

  return (
    <div className="text-center sm:text-left">
      <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">
        {count}
        <span className="text-yellow-400">+</span>
      </h3>
      <p className="text-gray-600 text-sm sm:text-base">{label}</p>
    </div>
  );
};

const WhyChooseUs = () => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div className="relative">
          <img
            src="https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/professional-workers-helping-with-moving-e1617543925671.jpg"
            alt="Professional Workers"
            className="w-full rounded-lg shadow-lg object-cover"
          />
        </div>

        {/* Right Content */}
        <div
          ref={ref}
          className="bg-white shadow-lg rounded-lg p-6 sm:p-10 relative z-10"
        >
          <p className="text-sm font-semibold text-yellow-500 uppercase mb-2">
            Why Choose Us
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            We Professional Moving Company
          </h2>
          <p className="text-gray-600 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            feugiat purus. Duis turpis nunc, aliquam id nunc ac, convallis
            dictum nisi. Curabitur vehicula tincidunt sapien vel accumsan.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mb-8">
            <button className="px-6 py-3 bg-gray-900 text-white font-medium rounded hover:bg-gray-800 transition">
              Know More
            </button>
            <button className="px-6 py-3 bg-yellow-400 text-black font-medium rounded hover:bg-yellow-500 transition">
              Contact Us
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <Counter
                key={index}
                value={stat.value}
                label={stat.label}
                inView={inView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
