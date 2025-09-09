import { FaTruck, FaBoxOpen, FaShieldAlt } from "react-icons/fa";

const AboutSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Content */}
        <div>
          <p className="text-sm font-semibold text-yellow-500 uppercase mb-2">
            About Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-snug">
            The Best Moving Company <br /> In The Country
          </h2>
          <p className="text-gray-600 mb-10 text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div
              className="group bg-white shadow-md border rounded-lg p-6 flex flex-col items-center text-center 
              transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:bg-yellow-400 hover:shadow-xl"
            >
              <FaTruck
                className="text-yellow-500 text-4xl mb-3 
                transition-colors duration-300 group-hover:text-white"
              />
              <p
                className="font-semibold text-gray-800 
                transition-colors duration-300 group-hover:text-black"
              >
                Free Estimate
              </p>
            </div>

            {/* Card 2 */}
            <div
              className="group bg-white shadow-md border rounded-lg p-6 flex flex-col items-center text-center 
              transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:bg-yellow-400 hover:shadow-xl"
            >
              <FaBoxOpen
                className="text-yellow-500 text-4xl mb-3 
                transition-colors duration-300 group-hover:text-white"
              />
              <p
                className="font-semibold text-gray-800 
                transition-colors duration-300 group-hover:text-black"
              >
                Packaging & Unpacking
              </p>
            </div>

            {/* Card 3 */}
            <div
              className="group bg-white shadow-md border rounded-lg p-6 flex flex-col items-center text-center 
              transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:bg-yellow-400 hover:shadow-xl"
            >
              <FaShieldAlt
                className="text-yellow-500 text-4xl mb-3 
                transition-colors duration-300 group-hover:text-white"
              />
              <p
                className="font-semibold text-gray-800 
                transition-colors duration-300 group-hover:text-black"
              >
                Moving Protection
              </p>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-white shadow-lg rounded-lg p-6 sm:p-8">
          <h3 className="bg-gray-900 text-white text-lg font-semibold py-3 px-4 rounded-t-md -mt-6 -mx-6 sm:-mt-8 sm:-mx-8 mb-6">
            Request A Quote
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="text"
              placeholder="Your Phone"
              className="w-full border rounded px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Moving From"
                className="w-full border rounded px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="text"
                placeholder="Moving To"
                className="w-full border rounded px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full border rounded px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>
            <button className="w-full bg-gray-900 text-white font-semibold py-3 rounded hover:bg-gray-800 transition">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
