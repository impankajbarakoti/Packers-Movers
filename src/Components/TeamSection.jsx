// TeamSection.jsx
import React from "react";

const team = [
  {
    name: "Nabeel Parry",
    role: "Moverie Manager",
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/elderly-cargo-man-in-uniform-poses-in-home-office-6XAG2PS.png",
  },
  {
    name: "Haven Thorrey",
    role: "Moverie Courier",
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/content-bearded-mover-delivering-boxes-UP2AG4B.png",
  },
  {
    name: "Hugh Craig",
    role: "Moverie Driver",
    img: "https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/deliveryman-with-carton-box-at-the-car-delivery-8W4L4MW.png",
  },
];

const TeamSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-yellow-500 uppercase font-semibold">Moverie Team</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          Our Professional Team
        </h2>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg bg-white hover:bg-[#0f1a2c] transition-colors duration-500"
            >
              {/* Image */}
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-[350px] object-contain mx-auto relative z-10"
              />

              {/* Name + Role */}
              <div className="bg-[#0f1a2c] text-white p-4 relative z-20">
                <h3 className="font-bold text-lg text-yellow-400">
                  {member.name}
                </h3>
                <p className="text-sm">{member.role}</p>
                {/* Yellow corner design */}
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-yellow-400 clip-path-triangle"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
