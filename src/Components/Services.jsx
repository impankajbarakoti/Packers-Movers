import {
  FaGlobe,
  FaWarehouse,
  FaBox,
  FaRoute,
  FaTruckMoving,
  FaBoxes,
} from "react-icons/fa";

const Services = () => {
  const services = [
    { icon: <FaGlobe />, title: "World Moving" },
    { icon: <FaWarehouse />, title: "Storage Units" },
    { icon: <FaBox />, title: "Moving Kits" },
    { icon: <FaRoute />, title: "Long Distance Moving" },
    { icon: <FaBoxes />, title: "Box Delivery" },
    { icon: <FaTruckMoving />, title: "Loading / Unloading" },
  ];

  return (
    <section className="py-16 bg-[#1c2b39] text-white">
      <div className="container mx-auto px-4 md:px-12 lg:px-20 text-center">
        {/* Heading */}
        <p className="text-sm font-semibold text-yellow-400 uppercase mb-2">
          Our Services
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Services We Provide
        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-transparent border border-gray-700 rounded-lg p-8 text-center 
              transition-all duration-300 ease-in-out hover:bg-yellow-400 hover:-translate-y-2"
            >
              <div
                className="text-5xl mb-4 mx-auto transition-colors duration-300 
                text-white group-hover:text-black"
              >
                {service.icon}
              </div>
              <h3
                className="text-lg font-semibold mb-3 transition-colors duration-300 
                text-white group-hover:text-black"
              >
                {service.title}
              </h3>
              <p
                className="text-sm text-gray-400 mb-4 transition-colors duration-300 
                group-hover:text-black"
              >
                Lorem ipsum dolor sit amet consectetur elit adipisic elit sed do
                eiusmod.
              </p>
              <a
                href="#"
                className="text-yellow-400 font-semibold text-sm transition-colors duration-300 
                group-hover:text-black"
              >
                Read More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
