import React from "react";

const ContactHero = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-[400px] flex items-center"
      style={{
        backgroundImage:
          "url('https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/delivery-man-with-cardboard-box-talking-by-phone.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/20"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-indigo-950">
        <h1 className="text-4xl lg:text-5xl font-bold mb-3">Contact Us</h1>
        <p className="text-sm">
          {/* <span className="hover:text-yellow-400 cursor-pointer">Home</span>{" "}
          &gt; <span className="text-yellow-400">About</span> */}
        </p>
      </div>
    </section>
  );
};

export default ContactHero;
