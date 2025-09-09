import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 100, label: "Project Completed" },
  { value: 92, label: "Packages Delivered" },
  { value: 89, label: "Commercial Goods" },
  { value: 95, label: "Delivered On Time" },
];

const CircleStat = ({ value, label, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000; // 2 sec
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

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = (count / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 100 100"
        className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 transform "
      >
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="6"
          fill="transparent"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="#facc15"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dy=".3em"
          className="text-lg sm:text-xl md:text-2xl font-bold fill-black"
        >
          {count}%
        </text>
      </svg>
      <p className="text-gray-800 font-medium text-sm sm:text-base md:text-lg">
        {label}
      </p>
    </div>
  );
};

const StatsSection = () => {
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
    <section
      ref={ref}
      className="bg-white py-12 shadow-lg rounded-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-12"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {stats.map((stat, index) => (
          <CircleStat
            key={index}
            value={stat.value}
            label={stat.label}
            inView={inView}
          />
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
