const CtaSection = () => {
  return (
    <section
      className="relative bg-no-repeat bg-center bg-cover sm:bg-contain sm:bg-top bg-fixed"
      style={{
        backgroundImage:
          "url('https://templatekit.jegtheme.com/moverie/wp-content/uploads/sites/72/2021/04/two-movers-in-uniform-using-hand-truck-while-transporting-refrigerator-in-apartment.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#1e2a36]/90"></div>

      {/* Yellow angled shape */}
      <div
        className="absolute top-0 right-0 w-1/3 md:w-1/4 h-full bg-yellow-500"
        style={{
          clipPath: "polygon(25% 0, 100% 0, 100% 100%, 0 100%)",
        }}
      ></div>

      {/* Content */}
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16 text-center text-white max-h-[420px]">
        <p className="text-xs sm:text-sm font-semibold text-yellow-400 uppercase tracking-wide mb-3">
          Ready 24 Hours
        </p>
        <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold mb-3 leading-snug">
          Movers 24 Hours A Days A Week
        </h2>
        <p className="text-gray-300 mb-5 sm:mb-6 text-xs sm:text-base lg:text-lg">
          Proin ullamcorper pretium orci. Donec nec scelerisque leo. Nam massa
          dolor imperdiet nec consequat congue idsem. Maecenas malesuada
          faucibus finibus donec vitae.
        </p>
        <a
          href="#"
          className="inline-block bg-yellow-500 text-gray-900 px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base font-semibold rounded-sm hover:bg-yellow-400 transition"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
};

export default CtaSection;
