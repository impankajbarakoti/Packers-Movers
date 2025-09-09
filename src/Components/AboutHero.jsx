import React from "react";

const AboutHero = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-[400px] flex items-center"
      style={{
        backgroundImage:
          "url('https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/busy-mover-making-notes-in-sketchpad.jpg')",
      }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black bg-opacity-40"></div> */}

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-indigo-950">
        <h1 className="text-4xl lg:text-5xl font-bold mb-3">About Us</h1>
        <p className="text-sm">
          {/* <span className="hover:text-yellow-400 cursor-pointer">Home</span>{" "}
          &gt; <span className="text-yellow-400">About</span> */}
        </p>
      </div>
    </section>
  );
};

export default AboutHero;
