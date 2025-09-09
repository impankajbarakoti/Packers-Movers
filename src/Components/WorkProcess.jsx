import { FileText, Box, Truck, Gift, Play } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Book Your Service",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
  },
  {
    icon: Box,
    title: "Pack Your Good",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
  },
  {
    icon: Truck,
    title: "Safe Loading",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
  },
  {
    icon: Gift,
    title: "Safe Delivery",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
  },
];

const WorkProcess = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-12 flex-wrap gap-6">
        <div>
          <p className="text-sm font-semibold text-yellow-500 uppercase tracking-wide">
            Work Process
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Make It Happens In 4 Steps
          </h2>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-500 shadow-md hover:bg-yellow-400 transition">
            <Play className="w-6 h-6 text-white" />
          </div>
          <span className="text-gray-700 font-medium">Video Introduction</span>
        </div>
      </div>

      {/* Steps */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center relative w-full"
          >
            {/* Circle */}
            <div className="w-28 h-28 flex items-center justify-center rounded-full border-2 border-yellow-500 transition-all duration-300 hover:bg-yellow-500 group">
              <step.icon className="w-10 h-10 text-yellow-500 group-hover:text-white transition" />
            </div>

            {/* Text */}
            <h3 className="mt-6 text-lg font-semibold text-gray-900">
              {step.title}
            </h3>
            <p className="mt-2 text-gray-600 text-sm">{step.desc}</p>

            {/* Curved Dashed Arrow (only on desktop & not last item) */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-12 right-[-60px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="120"
                  height="50"
                  viewBox="0 0 120 50"
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                >
                  {/* Curved Path */}
                  <path d="M0 25 C40 0, 30 50, 120 25" />
                  {/* Arrow Head */}
                  <path
                    d="M110 18 L120 25 L110 32"
                    fill="none"
                    stroke="#9CA3AF"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkProcess;
